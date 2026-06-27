@echo off
cd frontend
echo Installing frontend dependencies...
npm install
echo.
echo Starting Next.js dev server...
npm run dev
echo.
echo Frontend server stopped or failed to start.
pause
