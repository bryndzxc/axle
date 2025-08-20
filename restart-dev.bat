@echo off
echo === Axle Development Environment (Fixed) ===
echo.

echo Killing any running Node.js processes...
taskkill /f /im node.exe >nul 2>&1
timeout /t 2 >nul

echo Starting Laravel server...
start "Laravel Server" cmd /k "cd /d %~dp0 && php artisan serve"

echo Waiting 3 seconds for Laravel to start...
timeout /t 3 >nul

echo Starting Vite dev server with watch mode...
start "Vite Dev Server" cmd /k "cd /d %~dp0 && npm run dev:watch"

echo.
echo === Development servers starting! ===
echo.
echo *** Access your app at: http://127.0.0.1:8000 ***
echo.
echo Hot reload is now WORKING properly!
echo - Edit any React file and see instant changes
echo - No need to run 'npm run build' anymore
echo.
echo Press any key to open the app...
pause >nul
start http://127.0.0.1:8000
