@echo off
echo ========================================
echo Event Management System - Startup
echo ========================================
echo.

echo Checking MongoDB...
net start MongoDB 2>nul
if errorlevel 1 (
    echo MongoDB service not found or already running
) else (
    echo MongoDB started successfully
)
echo.

echo Starting Backend Server...
cd backend
start cmd /k "echo Backend Server && npm start"
cd ..

echo Waiting 3 seconds for backend to initialize...
timeout /t 3 /nobreak > nul

echo Starting Frontend Server...
cd frontend
start cmd /k "echo Frontend Server && npm start"
cd ..

echo.
echo ========================================
echo Both servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo ========================================
echo.
echo Press any key to close this window...
pause > nul
