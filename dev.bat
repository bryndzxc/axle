@echo off
echo ========================================
echo    AXLE DEVELOPMENT - ONE COMMAND
echo ========================================
echo.
echo This will start both servers with hot reload working!
echo.

REM Kill any existing processes
taskkill /f /im node.exe >nul 2>&1
taskkill /f /im php.exe >nul 2>&1

echo Starting development environment...
echo.

REM Use the new start script that works
npm run start

echo.
echo Access your app at: http://127.0.0.1:8000
echo Hot reload is ACTIVE!
pause
