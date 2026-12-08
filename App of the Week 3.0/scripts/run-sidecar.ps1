$ErrorActionPreference = "Stop"
$full = ""
if ($args -contains "--full") { $full = "--full" }
& ".\sidecar\.venv\Scripts\python.exe" ".\sidecar\server.py" $full
