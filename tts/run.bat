@echo off
chcp 65001 >nul
title Microsoft Emotional Neural TTS - Hayol Studio

cd /d "%~dp0"

if not "%1"=="" (
    python tts_engine.py %*
    goto end
)

:menu
cls
echo ================================================================
echo       MICROSOFT NEURAL TTS (JONLI EMOTSIYALI) - HAYOL STUDIO
echo ================================================================
echo.
echo Matn fayli: tts\chapter.txt
echo.
echo 🌟 YANGI AVLOD JONLI INSON OVOZLARI:
echo   [1] Ava         - Eng his-tuyg'uli ayol (Expressive, Natural)
echo   [2] Andrew      - Issiq va samimiy erkak (Warm, Authentic)
echo   [3] Emma        - Quvnoq va jonli ayol (Cheerful)
echo   [4] Brian       - Erkin va do'stona erkak (Casual)
echo.
echo 👥 TALABA VA PERSONAJLAR:
echo   [5] Ana         - Talaba qiz (Yosh qiz - Cute)
echo   [6] Eric        - Talaba yigit (Yosh yigit)
echo   [7] Christopher - Jiddiy detektiv / Tergovchi
echo   [8] Guy         - Ehtirosli erkak (Passionate)
echo   [9] Jenny       - Do'stona ayol (Soft)
echo  [10] Aria        - Pozitiv va chiroyli ayol
echo  [11] Roger       - Bosiq qariya / Hikoyachi
echo  [12] Michelle    - Rasmiy ayol / Ekspert
echo  [13] Steffan     - Dramatik / Sirli erkak
echo.
echo 🇺🇿 O'ZBEKCHA OVOZLAR:
echo  [14] Madina      - O'zbek ayol ovozi
echo  [15] Sardor      - O'zbek erkak ovozi
echo.
echo   [E] Matnni tahrirlash (chapter.txt)
echo   [Q] Chiqish
echo.
set /p choice="Tanlang (1-15, E, Q) [Default: 1]: "

if "%choice%"=="" set choice=1
if /i "%choice%"=="Q" goto end
if /i "%choice%"=="E" (
    start notepad chapter.txt
    goto menu
)

echo.
echo Emotsiyani tanlang (ixtiyoriy):
echo   [0] Standart (Oddiy)
echo   [1] Qo'rquv / Vahima (fearful)
echo   [2] Shivirlash / Sirli (whisper)
echo   [3] Hayajon / Xursandlik (cheerful)
echo   [4] Qayg'u / Xafalik (sad)
echo   [5] Jahldor / Qat'iy (angry)
echo   [6] Detektiv / Tergov (detective)
set /p emo="Emotsiya raqami (0-6) [Default: 0]: "

set EMOTAG=
if "%emo%"=="1" set EMOTAG=--emotion fearful
if "%emo%"=="2" set EMOTAG=--emotion whisper
if "%emo%"=="3" set EMOTAG=--emotion cheerful
if "%emo%"=="4" set EMOTAG=--emotion sad
if "%emo%"=="5" set EMOTAG=--emotion angry
if "%emo%"=="6" set EMOTAG=--emotion detective

python tts_engine.py %choice% %EMOTAG%
echo.
pause
goto menu

:end
