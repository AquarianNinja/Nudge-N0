#Requires -Version 5.1
$ErrorActionPreference = "Stop"

Write-Host "== Cohere Transcribe for Windows: setup ==" -ForegroundColor Cyan

# 1. ffmpeg
if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) {
    Write-Host "Installing ffmpeg via winget..."
    winget install --id Gyan.FFmpeg -e --accept-source-agreements --accept-package-agreements
    $env:Path = [System.Environment]::GetEnvironmentVariable("Path", "Machine") + ";" +
                [System.Environment]::GetEnvironmentVariable("Path", "User")
} else { Write-Host "ffmpeg: found" }

# 2. uv
if (-not (Get-Command uv -ErrorAction SilentlyContinue)) {
    Write-Host "Installing uv..."
    irm https://astral.sh/uv/install.ps1 | iex
    $env:Path += ";$env:USERPROFILE\.local\bin"
} else { Write-Host "uv: found" }

# 3. Python environment for the sidecar
Push-Location sidecar
uv venv --python 3.12

# Torch: pick the build for your hardware. CUDA if you have an NVIDIA GPU, else CPU.
$hasNvidia = Get-CimInstance Win32_VideoController | Where-Object { $_.Name -match "NVIDIA" }
if ($hasNvidia) {
    Write-Host "NVIDIA GPU detected: installing CUDA torch build..."
    uv pip install torch --index-url https://download.pytorch.org/whl/cu124
} else {
    Write-Host "No NVIDIA GPU: installing CPU torch build..."
    uv pip install torch --index-url https://download.pytorch.org/whl/cpu
    Write-Host "Installing torch-directml (AMD/Intel GPU acceleration, best-effort)..."
    uv pip install torch-directml
}

# transformers from main, exactly as the original requires, plus server deps
uv pip install "transformers[audio] @ git+https://github.com/huggingface/transformers"
uv pip install starlette uvicorn python-multipart websockets numpy huggingface_hub

Pop-Location

Write-Host ""
Write-Host "Setup complete. First run downloads the Nano model (0.9 GB)." -ForegroundColor Green
Write-Host "Test the engine alone:  sidecar\.venv\Scripts\python.exe sidecar\server.py"
Write-Host "Then build the app:     dotnet build -c Release TranscribeApp"
