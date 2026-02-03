@echo off
echo Starting HMS Backend Server...
cd /d "C:\Users\ADMIN\Desktop\HospitalMS\hmsbackend"
echo Backend running on: http://localhost:5000
echo API endpoint: http://localhost:5000/api/patients
node server.js
pause