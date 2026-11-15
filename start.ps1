# Kill any existing server on port 3000
$old = netstat -ano | Select-String ":3000\s" | ForEach-Object { ($_ -split '\s+')[-1] } | Select-Object -First 1
if ($old -and $old -match '^\d+$') {
    Write-Host "Stopping old server (PID $old)..."
    Stop-Process -Id $old -Force -ErrorAction SilentlyContinue
    Start-Sleep -Milliseconds 500
}
Write-Host "Starting Interview Prep server..."
Set-Location $PSScriptRoot
node src/server.js
