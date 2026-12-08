# Cohere Transcribe for Windows

Native Windows (WinUI 3, C#) front end for the Cohere Transcribe 2 speech
recognition models: Nano (450M) and Full (2B). Port of
simonw/cohere-transcribe-ui (Apache 2.0), with the original Python server
bundled as a local inference sidecar.

## Requirements
* Windows 10 19041+ or Windows 11
* .NET 8 SDK, Python 3.12 via uv, ffmpeg (setup.ps1 installs ffmpeg and uv)
* NVIDIA GPU recommended for speed; CPU works, slower; AMD/Intel GPUs use DirectML (best-effort)

## Setup
powershell -ExecutionPolicy Bypass -File scripts\setup.ps1

## Run
1. dotnet run --project TranscribeApp -c Release

The app starts the sidecar, waits for the model, then enables the controls.

## Options
Pass --full to the sidecar (edit scripts\run-sidecar.ps1) to also load the
2B model (4.3 GB download), enabling the model picker.

## License
Apache 2.0. Original work by Simon Willison (simonw/cohere-transcribe-ui)
and contributors; Windows port adds the WinUI 3 client and Windows-specific
server adaptations.
