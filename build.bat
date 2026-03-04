@echo off
echo ==========================================
echo  Legendary Gaming - Lethal Quests Editor
echo  EXE Build Baslatiliyor...
echo ==========================================
echo.

cd frontend
if %ERRORLEVEL% NEQ 0 (
    echo [HATA] frontend klasoru bulunamadi!
    pause
    exit /b 1
)

echo [1/2] React uygulamasi derleniyor...
call npm run build
if %ERRORLEVEL% NEQ 0 (
    echo [HATA] Build basarisiz!
    pause
    exit /b 1
)

echo.
echo [2/2] Electron EXE olusturuluyor (5-10 dakika surebilir)...
call npm run electron-build
if %ERRORLEVEL% NEQ 0 (
    echo [HATA] Electron build basarisiz!
    pause
    exit /b 1
)

echo.
echo ==========================================
echo  BUILD TAMAMLANDI!
echo ==========================================
echo.
echo EXE dosyasi: frontend\dist\
echo Installer: Lethal Quests Editor Setup.exe
echo.

REM Dist klasorunu ac
explorer "dist"

pause
