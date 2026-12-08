using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;
using TranscribeApp.Models;
using TranscribeApp.Services;
using Windows.Storage.Pickers;

namespace TranscribeApp;

public sealed partial class MainWindow : Window
{
    private readonly SidecarService _sidecar = new();
    private readonly TranscriptionService _api = new();
    private AudioCaptureService? _mic;
    private CancellationTokenSource? _liveCts;

    private readonly List<WordStamp> _allWords = new();
    private string _lastFullText = "";

    public MainWindow()
    {
        InitializeComponent();
        Title = "Cohere Transcribe 2";
        LanguageBox.ItemsSource = LanguageList.Items;
        LanguageBox.SelectedIndex = 0; // Auto-detect
        _ = StartAsync();
        Closed += (_, _) => _sidecar.Dispose();
    }

    private async Task StartAsync()
    {
        try
        {
            var info = await _sidecar.StartAndGetInfoAsync();
            StatusText.Text = $"Ready. Device: {info.Device}. Models: " +
                string.Join(", ", info.Models.Select(m => $"{m.Label} ({m.Status})"));
            ModelBox.ItemsSource = info.Models;
            ModelBox.SelectedIndex = 0;
            SetBusy(false);
        }
        catch (Exception ex)
        {
            BusyRing.IsActive = false;
            StatusText.Text = "Engine failed to start: " + ex.Message;
        }
    }

    private void SetBusy(bool busy)
    {
        BusyRing.IsActive = busy;
        PickFileButton.IsEnabled = !busy;
        RecordButton.IsEnabled = !busy;
        LiveButton.IsEnabled = !busy;
        ModelBox.IsEnabled = !busy;
    }

    private void OnSettingsChanged(object sender, object e) { /* read at call time */ }

    private void OnModelChanged(object sender, SelectionChangedEventArgs e) { /* read at call time */ }

    private (string? lang, string mode, bool ts, string model) ReadControls()
    {
        var lang = LanguageBox.SelectedIndex <= 0 ? null : (string)LanguageBox.SelectedItem;
        var mode = ModeBox.SelectedIndex == 1 ? "clean" : "verbatim";
        var ts = TimestampsBox.IsChecked == true;
        var model = (ModelBox.SelectedItem as ModelInfo)?.Key ?? "nano";
        return (lang, mode, ts, model);
    }

    private async void OnPickFile(object sender, RoutedEventArgs e)
    {
        var picker = new FileOpenPicker();
        // WinUI 3 unpackaged apps need the window handle for pickers
        var hwnd = WinRT.Interop.WindowNative.GetWindowHandle(this);
        WinRT.Interop.InitializeWithWindow.Initialize(picker, hwnd);
        picker.FileTypeFilter.Add(".mp3"); picker.FileTypeFilter.Add(".wav");
        picker.FileTypeFilter.Add(".m4a"); picker.FileTypeFilter.Add(".flac");
        picker.FileTypeFilter.Add(".ogg"); picker.FileTypeFilter.Add(".mp4");
        picker.FileTypeFilter.Add(".mkv"); picker.FileTypeFilter.Add(".webm");
        var file = await picker.PickSingleFileAsync();
        if (file is null) return;

        SetBusy(true);
        StatusText.Text = "Transcribing " + file.Name + "...";
        try
        {
            var (lang, mode, ts, model) = ReadControls();
            var result = await _api.TranscribeFileAsync(file.Path, lang, mode, ts, model);
            AppendResult(result);
            StatusText.Text = $"Done in {result.Elapsed:F1}s ({result.Duration:F1}s of audio).";
        }
        catch (Exception ex) { StatusText.Text = "Error: " + ex.Message; }
        SetBusy(false);
    }

    private async void OnRecord(object sender, RoutedEventArgs e)
    {
        if (_mic is null)
        {
            try { _mic = await AudioCaptureService.CreateAsync(); }
            catch (Exception ex) { StatusText.Text = "Microphone error: " + ex.Message; return; }
        }
        if (_mic.IsRecording)
        {
            _mic.Stop();
            return;
        }
        _mic.Start();
        RecordButton.Content = "Stop recording";
        StatusText.Text = "Recording... click Stop to transcribe.";
        _mic.ClipFinished += async (_, clip) =>
        {
            DispatcherQueue.TryEnqueue(() =>
            {
                RecordButton.Content = "Record";
                SetBusy(true);
                StatusText.Text = "Transcribing clip...";
            });
            try
            {
                var (lang, mode, ts, model) = ReadControls();
                var result = await _api.TranscribePcmAsync(clip, lang, mode, ts, model);
                DispatcherQueue.TryEnqueue(() =>
                {
                    AppendResult(result);
                    StatusText.Text = $"Done in {result.Elapsed:F1}s.";
                    SetBusy(false);
                });
            }
            catch (Exception ex)
            {
                DispatcherQueue.TryEnqueue(() => { StatusText.Text = "Error: " + ex.Message; SetBusy(false); });
            }
        };
    }

    private async void OnLive(object sender, RoutedEventArgs e)
    {
        if (_liveCts is not null) { _liveCts.Cancel(); return; }

        if (_mic is null)
        {
            try { _mic = await AudioCaptureService.CreateAsync(); }
            catch (Exception ex) { StatusText.Text = "Microphone error: " + ex.Message; return; }
        }

        _liveCts = new CancellationTokenSource();
        LiveButton.Content = "Stop live";
        PartialText.Text = "";
        var (lang, mode, _, model) = ReadControls();

        try
        {
            await foreach (var evt in _api.LiveStreamAsync(_mic, lang, mode, model, _liveCts.Token))
            {
                if (evt.Type == "partial")
                {
                    PartialText.Text = evt.Text;
                }
                else if (evt.Type == "final")
                {
                    PartialText.Text = "";
                    AppendFinal(evt.Text, evt.Words);
                }
                else if (evt.Type == "done")
                {
                    break;
                }
            }
        }
        catch (OperationCanceledException) { }
        catch (Exception ex) { StatusText.Text = "Live error: " + ex.Message; }

        LiveButton.Content = "Live transcription";
        _liveCts.Dispose();
        _liveCts = null;
    }

    private void AppendResult(TranscribeResult r)
    {
        _lastFullText = r.Text;
        _allWords.Clear();
        if (r.Words is not null) _allWords.AddRange(r.Words);
        TranscriptText.Text = r.Text;
        TimingText.Text = r.Words is null ? "" : $"{r.Words.Count} words, timestamps on.";
        TranscriptScroll.ChangeView(null, TranscriptScroll.ScrollableHeight, null, true);
    }

    private void AppendFinal(string text, List<WordStamp>? words)
    {
        if (!string.IsNullOrWhiteSpace(text))
        {
            _lastFullText += (_lastFullText.Length > 0 && !char.IsWhiteSpace(_lastFullText[^1]) ? " " : "") + text;
            if (words is not null) _allWords.AddRange(words);
            TranscriptText.Text = _lastFullText;
            TranscriptScroll.ChangeView(null, TranscriptScroll.ScrollableHeight, null, true);
        }
    }

    private async void OnSaveSrt(object sender, RoutedEventArgs e)
        => await ExportAsync("srt");

    private async void OnSaveJson(object sender, RoutedEventArgs e)
        => await ExportAsync("json");

    private async Task ExportAsync(string kind)
    {
        if (_allWords.Count == 0 && _lastFullText.Length == 0)
        {
            StatusText.Text = "Nothing to export yet.";
            return;
        }
        var picker = new FileSavePicker();
        var hwnd = WinRT.Interop.WindowNative.GetWindowHandle(this);
        WinRT.Interop.InitializeWithWindow.Initialize(picker, hwnd);
        picker.SuggestedFileName = "transcript";
        if (kind == "srt")
        {
            picker.FileTypeChoices.Add("SubRip", new List<string> { ".srt" });
        }
        else
        {
            picker.FileTypeChoices.Add("JSON", new List<string> { ".json" });
        }
        var file = await picker.PickSaveFileAsync();
        if (file is null) return;
        var text = kind == "srt"
            ? ExportService.ToSrt(_allWords.Count > 0 ? _allWords : null, _lastFullText)
            : ExportService.ToJson(_lastFullText, _allWords);
        await FileIO.WriteTextAsync(file, text);
        StatusText.Text = "Saved " + file.Name;
    }

    private void OnClear(object sender, RoutedEventArgs e)
    {
        _lastFullText = "";
        _allWords.Clear();
        TranscriptText.Text = "";
        PartialText.Text = "";
        TimingText.Text = "";
    }
}
