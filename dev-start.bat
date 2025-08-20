@echo off
echo Starting Axle Development Environment...
echo.
echo 🚀 Starting Laravel server...
start "Laravel Server" cmd /k "cd /d %~dp0 && php artisan serve"
timeout /t 2 /nobreak >nul

echo 📦 Starting Vite dev server...
start "Vite Dev Server" cmd /k "cd /d %~dp0 && npm run dev"
timeout /t 2 /nobreak >nul

echo.
echo ✅ Development servers started!
echo 🌐 Laravel: http://127.0.0.1:8000
echo ⚡ Vite HMR: http://localhost:5173
echo.
echo 💡 Make changes to your React/CSS files and they will auto-reload!
echo 🛑 Close both terminal windows to stop servers
echo.
pause
