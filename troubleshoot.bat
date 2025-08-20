@echo off
echo ================================================
echo           AXLE TROUBLESHOOT SCRIPT
echo ================================================
echo.
echo This script will fix common React/Vite issues:
echo - Clear all caches
echo - Reinstall dependencies with stable versions
echo - Restart development servers
echo.
set /p continue="Continue? (y/n): "
if /i not "%continue%"=="y" goto :end

echo.
echo [1/7] Stopping all Node.js processes...
taskkill /f /im node.exe >nul 2>&1

echo [2/7] Clearing npm cache...
npm cache clean --force

echo [3/7] Removing node_modules...
if exist node_modules rmdir /s /q node_modules

echo [4/7] Removing package-lock.json...
if exist package-lock.json del package-lock.json

echo [5/7] Installing dependencies with stable versions...
npm install

echo [6/7] Clearing Laravel caches...
php artisan config:clear
php artisan cache:clear
php artisan view:clear

echo [7/7] Starting development servers...
start "Laravel" cmd /k "cd /d %~dp0 && php artisan serve"
timeout /t 3 >nul
start "Vite" cmd /k "cd /d %~dp0 && npm run dev"

echo.
echo ================================================
echo              TROUBLESHOOT COMPLETE!
echo ================================================
echo.
echo Your development environment is now running:
echo - Laravel: http://127.0.0.1:8000
echo - Vite: http://127.0.0.1:5173 (background)
echo.
echo Access your app at: http://127.0.0.1:8000
echo.
:end
pause
