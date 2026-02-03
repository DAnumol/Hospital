@echo off
echo Starting Hospital Management System...
echo.

echo Starting Backend Server...
start "HMS Backend" cmd /k "cd hmsbackend && npm run dev"

timeout /t 3 /nobreak > nul

echo Starting Frontend Server...
start "HMS Frontend" cmd /k "cd HMS && npm run dev"

echo.
echo Both servers are starting...
echo Backend: http://localhost:3000
echo Frontend: http://localhost:5173
echo.
pause