using System;
using System.Collections.Generic;
using System.IO;
using System.Net.Http;
using System.Net.WebSockets;
using System.Text;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;
using TranscribeApp.Models;

namespace TranscribeApp.Services;

public sealed class TranscriptionService
{
    private static readonly HttpClient Http = new() { Timeout = TimeSpan.FromMinutes(30) };
    private static string Base => $"http://127.0.0.1:{SidecarService.Port}";

    public async Task<TranscribeResult> TranscribeFileAsync(
        string path, string? language, string mode, bool timestamps, string model)
    {
        using var form = new MultipartFormDataContent();
        await using var fs = File.OpenRead(path);
        form.Add(new StreamContent(fs), "audio", Path.GetFileName(path));
        if (language is not null) form.Add(new StringContent(language), "language");
        form.Add(new StringContent(mode), "mode");
        if (timestamps) form.Add(new StringContent("1"), "timestamps");
        form.Add(new StringContent(model), "model");

        using var resp = await Http.PostAsync($"{Base}/transcribe", form);
        var body = await resp.Content.ReadAsStringAsync();
        if (!resp.IsSuccessStatusCode)
            throw new InvalidOperationException(JsonDocument.Parse(body).RootElement.GetProperty("error").GetString());
        return JsonSerializer.Deserialize<TranscribeResult>(body)!;
    }

    /// <summary>Send a finished PCM clip (16 kHz mono float32) as a wav-less raw upload.</summary>
    public Task<TranscribeResult> TranscribePcmAsync(
        float[] pcm, string? language, string mode, bool timestamps, string model)
        => TranscribePcmCoreAsync(pcm, language, mode, timestamps, model, 1);

    private async Task<TranscribeResult> TranscribePcmCoreAsync(
        float[] pcm, string? language, string mode, bool timestamps, string model, int attempt)
    {
        // Wrap raw float32 in a RIFF/wav header so ffmpeg accepts it over /transcribe
        using var form = new MultipartFormDataContent();
        form.Add(new ByteArrayContent(WavFromPcm(pcm)), "audio", "clip.wav");
        if (language is not null) form.Add(new StringContent(language), "language");
        form.Add(new StringContent(mode), "mode");
        if (timestamps) form.Add(new StringContent("1"), "timestamps");
        form.Add(new StringContent(model), "model");

        using var resp = await Http.PostAsync($"{Base}/transcribe", form);
        var body = await resp.Content.ReadAsStringAsync();
        if (!resp.IsSuccessStatusCode)
        {
            // The sidecar loads lazily on first use of a model; one retry covers it
            if (resp.StatusCode == System.Net.HttpStatusCode.ServiceUnavailable && attempt == 1)
            {
                await Task.Delay(3000);
                return await TranscribePcmCoreAsync(pcm, language, mode, timestamps, model, 2);
            }
            throw new InvalidOperationException(JsonDocument.Parse(body).RootElement.GetProperty("error").GetString());
        }
        return JsonSerializer.Deserialize<TranscribeResult>(body)!;
    }

    /// <summary>
    /// Live mode: streams mic audio over /live as 16 kHz float32 PCM, exactly like
    /// the original browser client, and yields partial/final/done events.
    /// </summary>
    public async IAsyncEnumerable<LiveEvent> LiveStreamAsync(
        AudioCaptureService mic, string? language, string mode, string model,
        [System.Runtime.CompilerServices.EnumeratorCancellation] CancellationToken ct)
    {
        using var ws = new ClientWebSocket();
        var qs = $"?mode={mode}&model={model}";
        if (language is not null) qs += $"&language={language}";
        await ws.ConnectAsync(new Uri($"ws://127.0.0.1:{SidecarService.Port}/live{qs}"), ct);

        var sendTask = PumpMicToSocketAsync(mic, ws, ct);
        var buffer = new byte[64 * 1024];

        while (!ct.IsCancellationRequested && ws.State == WebSocketState.Open)
        {
            WebSocketReceiveResult msg;
            try { msg = await ws.ReceiveAsync(new ArraySegment<byte>(buffer), ct); }
            catch (WebSocketException) { break; }
            if (msg.MessageType == WebSocketMessageType.Close) break;
            var evt = JsonSerializer.Deserialize<LiveEvent>(
                Encoding.UTF8.GetString(buffer, 0, msg.Count))!;
            yield return evt;
            if (evt.Type == "done") break;
        }

        try
        {
            if (ws.State == WebSocketState.Open)
                await ws.SendAsync(Encoding.UTF8.GetBytes("stop"), WebSocketMessageType.Text, true, ct);
            await sendTask.WaitAsync(TimeSpan.FromSeconds(2), CancellationToken.None);
        }
        catch { /* socket may already be closing */ }
    }

    private static async Task PumpMicToSocketAsync(AudioCaptureService mic, ClientWebSocket ws, CancellationToken ct)
    {
        await foreach (var chunk in mic.LiveChunksAsync(ct))
        {
            if (ws.State != WebSocketState.Open) break;
            var bytes = new byte[chunk.Length * 4];
            Buffer.BlockCopy(chunk, 0, bytes, 0, bytes.Length);
            await ws.SendAsync(bytes, WebSocketMessageType.Binary, true, ct);
        }
    }

    internal static byte[] WavFromPcm(float[] pcm, int sampleRate = 16000)
    {
        using var ms = new MemoryStream();
        using var w = new BinaryWriter(ms);
        int byteLen = pcm.Length * 4;
        w.Write("RIFF"u8); w.Write(36 + byteLen); w.Write("WAVE"u8);
        w.Write("fmt "u8); w.Write(16); w.Write((short)3); w.Write((short)1);
        w.Write(sampleRate); w.Write(sampleRate * 4); w.Write((short)4); w.Write((short)32);
        w.Write("data"u8); w.Write(byteLen);
        foreach (var s in pcm) w.Write(s);
        w.Flush();
        return ms.ToArray();
    }
}
