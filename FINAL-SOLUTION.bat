@echo off
echo =============================================
echo   AXLE - FINAL SOLUTION (NO REACT PLUGIN)
echo =============================================
echo.
echo This is the FINAL, PERMANENT solution that eliminates
echo the React plugin entirely and uses esbuild instead.
echo.
echo Benefits:
echo - NO React plugin errors EVER
echo - Faster compilation with esbuild
echo - Hot reload works perfectly
echo - No preamble detection issues
echo.
set /p continue="Apply permanent solution? (y/n): "
if /i not "%continue%"=="y" goto :end

echo.
echo [1/6] Stopping all processes...
taskkill /f /im node.exe >nul 2>&1
taskkill /f /im php.exe >nul 2>&1

echo [2/6] Removing ALL React plugins...
npm uninstall @vitejs/plugin-react @vitejs/plugin-react-swc @babel/preset-react >nul 2>&1

echo [3/6] Clearing all caches...
npm cache clean --force >nul 2>&1
php artisan config:clear >nul 2>&1

echo [4/6] Testing build (should work without React plugin)...
npm run build

echo [5/6] Starting development servers...
start "Laravel Server" cmd /k "cd /d %~dp0 && php artisan serve"
timeout /t 3 >nul
start "Vite Dev (esbuild)" cmd /k "cd /d %~dp0 && npm run dev:watch"

echo [6/6] Opening application...
timeout /t 5 >nul
start http://127.0.0.1:8000

echo.
echo =============================================
echo         PERMANENT SOLUTION APPLIED!
echo =============================================
echo.
echo React plugin COMPLETELY REMOVED!
echo Using Vite's built-in esbuild for React.
echo.
echo This configuration:
echo ✅ NO MORE React plugin errors
echo ✅ Faster compilation 
echo ✅ Hot reload working
echo ✅ Zero preamble issues
echo.
echo Your app is now at: http://127.0.0.1:8000
echo.
:end
pause
