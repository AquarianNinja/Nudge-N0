using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Channels;
using System.Threading.Tasks;
using Windows.Foundation;
using Windows.Media;
using Windows.Media.Audio;
using Windows.Media.Capture;
using Windows.Media.Render;
using Windows.Storage.Streams;

namespace TranscribeApp.Services;

public sealed class AudioCaptureService : IDisposable
{
    public const int SampleRate = 16000;
    private AudioGraph? _graph;
    private AudioDeviceInputNode? _input;
    private AudioFrameOutputNode? _output;
    private readonly Channel<float[]> _liveChannel =
        Channel.CreateBounded<float[]>(new BoundedChannelOptions(64) { FullMode = DropOldest });
    private readonly List<float> _clip = new();
    private readonly object _gate = new();
    private bool _recordingClip;

    public bool IsRecordingClip { get; private set; }

    public event EventHandler<float[]>? ClipFinished;

    public static async Task<AudioCaptureService> CreateAsync()
    {
        var svc = new AudioCaptureService();
        var settings = new AudioGraphSettings(MediaCategory.Speech)
        {
            // Ask the graph for exactly what the model wants; device input is resampled
            EncodingProperties = new AudioEncodingProperties
            {
                Subtype = "Float", SampleRate = SampleRate, ChannelCount = 1, BitsPerSample = 32,
            },
            QuantumSizeSelectionMode = QuantumSizeSelectionMode.ClosestToDesired,
            DesiredSamplesPerQuantum = 480, // 30 ms frames, matching the server VAD
        };
        var create = await AudioGraph.CreateAsync(settings);
        if (create.Status != AudioGraphCreationStatus.Success)
            throw new InvalidOperationException("AudioGraph failed: " + create.Status);
        svc._graph = create.Graph;

        svc._input = svc._graph.CreateAudioDeviceInputNode();
        svc._output = svc._graph.CreateFrameOutputNode(svc._input.EncodingProperties);
        svc._input.AddOutgoingConnection(svc._output);

        svc._graph.UnrecoverableErrorOccurred += (_, args) =>
            System.Diagnostics.Debug.WriteLine("AudioGraph error: " + args.Error);

        svc._graph.Start();
        svc._graph.QuantumStarted += _ => svc.OnQuantum();
        return svc;
    }

    private unsafe void OnQuantum()
    {
        if (_output is null) return;
        var frame = _output.ReadFrame();
        if (frame is null) return;

        using var locked = frame.LockBuffer(AudioBufferAccessMode.Read);
        using var reference = locked.CreateReference();
        var samples = new float[0];
        unsafe
        {
            ((IMemoryBufferByteAccess)reference).GetBuffer(out byte* dataIn, out uint capacity);
            int byteCount = (int)reference.Length;
            if (byteCount <= 0) { frame.UnlockBuffer(); return; }
            samples = new float[byteCount / 4];
            fixed (float* dst = samples)
            {
                Buffer.MemoryCopy(dataIn, dst, samples.Length * 4, byteCount);
            }
        }
        frame.UnlockBuffer();

        lock (_gate)
        {
            if (_recordingClip) _clip.AddRange(samples);
        }
        _liveChannel.Writer.TryWrite(samples);
    }

    /// <summary>Start a record-then-transcribe clip.</summary>
    public void Start()
    {
        lock (_gate) { _clip.Clear(); IsRecordingClip = true; _recordingClip = true; }
        _input?.Start();
    }

    /// <summary>Stop and emit the clip to ClipFinished subscribers.</summary>
    public void Stop()
    {
        lock (_gate)
        {
            IsRecordingClip = false;
            _recordingClip = false;
        }
        float[] clip;
        lock (_gate) { clip = _clip.ToArray(); }
        _input?.Stop();
        ClipFinished?.Invoke(this, clip);
    }

    /// <summary>Continuous stream for live mode (no clip bookkeeping).</summary>
    public IAsyncEnumerable<float[]> LiveChunksAsync(CancellationToken ct) =>
        _liveChannel.Reader.ReadAllAsync(ct);

    public void Dispose()
    {
        _liveChannel.Writer.TryComplete();
        _graph?.Stop();
        _graph?.Dispose();
    }
}
