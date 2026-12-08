using System;
using System.Diagnostics;
using System.IO;
using System.Net.Http;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;
using TranscribeApp.Models;

namespace TranscribeApp.Services;

/// <summary>
/// Starts the bundled Python sidecar (server.py) and stops it when the app exits.
/// </summary>
public sealed class SidecarService : IDisposable
{
    public const int Port = 8778;
    private Process? _proc;
    private static readonly HttpClient Http = new() { Timeout = TimeSpan.FromSeconds(30) };

    public async Task<EngineInfo> StartAndGetInfoAsync(CancellationToken ct = default)
    {
        var baseDir = AppContext.BaseDirectory;
        var venvPython = Path.Combine(baseDir, "sidecar", ".venv", "Scripts", "python.exe");
        var serverPy = Path.Combine(baseDir, "sidecar", "server.py");
        if (!File.Exists(venvPython) || !File.Exists(serverPy))
            throw new InvalidOperationException(
                "Sidecar not found. Run scripts\\setup.ps1 first, then copy sidecar\\ with its .venv next to the exe.");

        _proc = Process.Start(new ProcessStartInfo
        {
            FileName = venvPython,
            Arguments = $"\"{serverPy}\" --port {Port}",
            UseShellExecute = false,
            CreateNoWindow = true,
            WorkingDirectory = Path.GetDirectoryName(serverPy)!,
        });

        // Wait for /info to answer, up to the model-load window
        var deadline = DateTime.UtcNow.AddMinutes(10);
        while (DateTime.UtcNow < deadline)
        {
            ct.ThrowIfCancellationRequested();
            try
            {
                var json = await Http.GetStringAsync($"http://127.0.0.1:{Port}/info", ct);
                var info = JsonSerializer.Deserialize<EngineInfo>(json)!;
                if (info.Models.Count > 0 && info.Models[0].Status == "ready")
                    return info;
            }
            catch (HttpRequestException) { /* not up yet */ }
            catch (TaskCanceledException) { /* long model load, retry */ }
            await Task.Delay(500, ct);
        }
        throw new TimeoutException("Sidecar did not become ready in 10 minutes.");
    }

    public void Dispose()
    {
        try { if (_proc is { HasExited: false }) _proc.Kill(entireProcessTree: true); }
        catch { /* best effort */ }
    }
}
