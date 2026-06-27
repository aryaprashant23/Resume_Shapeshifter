@echo off
echo =========================================
echo Starting Resume Shapeshifter Environment
echo =========================================

echo Launching Backend...
start "Backend Server" cmd /c run_backend.bat

echo Launching Frontend...
start "Frontend Server" cmd /c run_frontend.bat

echo.
echo Both servers are launching in separate windows!
echo - Frontend will be accessible at: http://localhost:3000
echo - Backend API will be accessible at: http://localhost:8000
echo.
pause
