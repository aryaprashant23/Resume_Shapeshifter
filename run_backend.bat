@echo off
cd backend
if not exist venv (
    echo Creating virtual environment...
    python -m venv venv
)
call venv\Scripts\activate.bat
echo Installing backend dependencies...
pip install -r requirements.txt
echo.
echo Starting FastAPI server...
python main.py
echo.
echo Backend server stopped or failed to start.
pause
