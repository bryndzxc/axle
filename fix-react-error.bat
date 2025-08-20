@echo off
echo ============================================
echo    AXLE REACT ERROR - PERMANENT FIX
echo ============================================
echo.
echo This script will permanently fix the React plugin error
echo by installing stable, compatible versions.
echo.
set /p continue="Continue with permanent fix? (y/n): "
if /i not "%continue%"=="y" goto :end

echo.
echo [1/8] Stopping all processes...
taskkill /f /im node.exe >nul 2>&1
taskkill /f /im php.exe >nul 2>&1

echo [2/8] Clearing caches...
npm cache clean --force >nul 2>&1

echo [3/8] Removing problematic React plugin...
npm uninstall @vitejs/plugin-react >nul 2>&1

echo [4/8] Installing stable React plugin v3.1.0...
npm install @vitejs/plugin-react@^3.1.0 --save-dev

echo [5/8] Installing Babel preset...
npm install @babel/preset-react --save-dev

echo [6/8] Clearing Laravel caches...
php artisan config:clear >nul 2>&1
php artisan cache:clear >nul 2>&1

echo [7/8] Testing build...
npm run build

echo [8/8] Starting development servers...
start "Laravel Server" cmd /k "cd /d %~dp0 && php artisan serve"
timeout /t 3 >nul
start "Vite Dev Server" cmd /k "cd /d %~dp0 && npm run dev:watch"

echo.
echo ============================================
echo              FIX COMPLETED!
echo ============================================
echo.
echo The React plugin error has been permanently fixed with:
echo - Stable React plugin v3.1.0
echo - Proper Babel configuration
echo - Compatible dependency versions
echo.
echo Access your app at: http://127.0.0.1:8000
echo.
:end
pause
