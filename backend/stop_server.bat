@echo off
echo Finding and stopping server on port 8001...
echo.

for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8001 ^| findstr LISTENING') do (
    echo Found process ID: %%a
    echo Stopping process...
    taskkill /PID %%a /F >nul 2>&1
    if %errorlevel% == 0 (
        echo [OK] Server stopped successfully.
    ) else (
        echo [ERROR] Could not stop process. You may need administrator privileges.
        echo Try running this script as administrator.
    )
    goto :found
)

echo [INFO] No process found using port 8001.
echo Server is not running.

:found
echo.
pause
