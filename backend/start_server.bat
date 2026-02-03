@echo off
echo Starting SJSU Parking Platform Backend...
echo.

REM Check if port 8001 is already in use
netstat -ano | findstr :8001 >nul
if %errorlevel% == 0 (
    echo.
    echo WARNING: Port 8001 is already in use!
    echo The server may already be running.
    echo.
    echo To check, open: http://localhost:8001/api/health
    echo.
    echo If you want to stop the existing server, run: .\stop_server.bat
    echo.
    pause
    goto :end
)

REM Try python3.10 command first
python3.10 -c "import fastapi" >nul 2>&1
if %errorlevel% == 0 (
    echo Using python3.10
    echo Starting server on port 8001...
    python3.10 main.py 8001
    goto :end
)

REM Try Windows Store Python 3.10 with full path
if exist "C:\Users\User\AppData\Local\Microsoft\WindowsApps\python3.10.exe" (
    echo Using Windows Store Python 3.10
    C:\Users\User\AppData\Local\Microsoft\WindowsApps\python3.10.exe main.py
    goto :end
)

REM Try default python
python -c "import fastapi" >nul 2>&1
if %errorlevel% == 0 (
    echo Using default python
    python main.py
    goto :end
)

REM Try py launcher
py -3 -c "import fastapi" >nul 2>&1
if %errorlevel% == 0 (
    echo Using py -3
    py -3 main.py
    goto :end
)

echo.
echo ERROR: Could not find Python with FastAPI installed.
echo.
echo Please install dependencies first:
echo   pip install -r requirements.txt
echo.
echo Or use: python3.10 main.py
echo.
pause

:end
