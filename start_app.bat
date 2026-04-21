@echo off
echo ==================================================
echo Starting Resume Analyzer (Frontend + Backend Merge)
echo ==================================================

echo.
echo [1/2] Building Vite React App...
cd frontend
call npm install
call npm run build
if %errorlevel% neq 0 (
    echo Building the frontend failed!
    exit /b %errorlevel%
)
cd ..

echo.
echo [2/2] Launching FastAPI Backend...
echo The app will be available natively at http://localhost:8000/
echo.
uvicorn api:app --host 127.0.0.0 --port 8000 --reload
