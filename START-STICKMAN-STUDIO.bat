@echo off
title Stickman Studio - Hayol
cd /d "%~dp0"

echo ============================================================
echo           STICKMAN STUDIO - HAYOL ISHGA TUSHMOQDA
echo ============================================================
echo.

where node >nul 2>nul
if errorlevel 1 if exist "C:\Program Files\nodejs\node.exe" set "PATH=C:\Program Files\nodejs;%APPDATA%\npm;%PATH%"
where node >nul 2>nul
if errorlevel 1 if exist "%LocalAppData%\Programs\nodejs\node.exe" set "PATH=%LocalAppData%\Programs\nodejs;%APPDATA%\npm;%PATH%"
where node >nul 2>nul
if errorlevel 1 if defined ProgramW6432 if exist "%ProgramW6432%\nodejs\node.exe" set "PATH=%ProgramW6432%\nodejs;%APPDATA%\npm;%PATH%"

where node >nul 2>nul
if errorlevel 1 goto node_missing

where npm >nul 2>nul
if errorlevel 1 if exist "C:\Program Files\nodejs\npm.cmd" set "PATH=C:\Program Files\nodejs;%APPDATA%\npm;%PATH%"

if exist "node_modules\vite\bin\vite.js" goto deps_ready
echo [INFO] Paketlar o'rnatilmoqda, kuting...
call npm install
if errorlevel 1 goto npm_install_fail

:deps_ready
echo [1/2] Mahalliy Matn AI: Ollama tekshirilmoqda...
where ollama >nul 2>nul
if errorlevel 1 goto no_ollama
echo       Ollama aniqlandi, fon rejimida yoqilmoqda...
start "Hayol - Ollama" /min cmd /c "ollama serve"
goto check_server

:no_ollama
echo       Ollama topilmadi. Dastur standart rejimda ishlaydi.

:check_server
echo.
echo [2/2] Stickman Studio serveri tekshirilmoqda...
netstat -ano 2>nul | findstr "127.0.0.1:5173 " | findstr "LISTENING" >nul 2>nul
if errorlevel 1 goto start_server
echo       Stickman Studio allaqachon ishlab turibdi: http://127.0.0.1:5173
echo       Brauzerda ochilmoqda...
start "" "http://127.0.0.1:5173"
echo.
pause
exit /b 0

:start_server
echo       Brauzer avtomatik ochiladi: http://127.0.0.1:5173
echo.
echo ============================================================
echo   Dastur muvaffaqiyatli ishga tushdi!
echo   Ushbu qora konsol oynasini yopmang.
echo   Studiyani to'xtatish uchun shu oynani yopishingiz mumkin.
echo ============================================================
echo.

where npm >nul 2>nul
if errorlevel 1 goto start_vite_direct
call npm run dev -- --host 127.0.0.1 --port 5173 --open
goto after_server

:start_vite_direct
node "node_modules\vite\bin\vite.js" --host 127.0.0.1 --port 5173 --open

:after_server
if errorlevel 1 goto server_error
exit /b 0

:node_missing
echo [XATO] Node.js topilmadi.
echo Iltimos, https://nodejs.org saytidan Node.js ni o'rnating.
echo.
pause
exit /b 1

:npm_install_fail
echo [XATO] Paketlarni o'rnatib bo'lmadi.
echo.
pause
exit /b 1

:server_error
echo.
echo [XATO] Studio serveri kutilmaganda to'xtadi.
echo.
pause
exit /b 1
