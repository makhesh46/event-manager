# Event Management System - Startup Script
# PowerShell version

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Event Management System - Startup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check and start MongoDB
Write-Host "Checking MongoDB..." -ForegroundColor Yellow
try {
    Start-Service MongoDB -ErrorAction Stop
    Write-Host "✓ MongoDB started successfully" -ForegroundColor Green
} catch {
    Write-Host "! MongoDB service not found or already running" -ForegroundColor Yellow
}
Write-Host ""

# Start Backend
Write-Host "Starting Backend Server..." -ForegroundColor Yellow
$backend = Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\backend'; npm start" -PassThru
Write-Host "✓ Backend server starting..." -ForegroundColor Green

# Wait for backend to initialize
Write-Host "Waiting 3 seconds for backend to initialize..." -ForegroundColor Yellow
Start-Sleep -Seconds 3

# Start Frontend
Write-Host "Starting Frontend Server..." -ForegroundColor Yellow
$frontend = Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\frontend'; npm start" -PassThru
Write-Host "✓ Frontend server starting..." -ForegroundColor Green

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Both servers are starting..." -ForegroundColor Green
Write-Host "Backend:  http://localhost:5000" -ForegroundColor White
Write-Host "Frontend: http://localhost:3000" -ForegroundColor White
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Frontend will open automatically in your browser..." -ForegroundColor Yellow
Write-Host ""
Write-Host "Press Ctrl+C to stop all servers" -ForegroundColor Red

# Keep script running
try {
    Wait-Process -Id $backend.Id, $frontend.Id
} catch {
    Write-Host "`nServers stopped" -ForegroundColor Yellow
}
