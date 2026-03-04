@echo off
echo ==========================================
echo  Legendary Gaming - Lethal Quests Editor
echo  Development Mode Baslatiliyor...
echo ==========================================
echo.

cd frontend
if %ERRORLEVEL% NEQ 0 (
    echo [HATA] frontend klasoru bulunamadi!
    echo Lutfen install.bat calistirin.
    pause
    exit /b 1
)

echo Uygulama aciliyor...
echo.
echo [NOT] Uygulamayi kapatmak icin bu pencereyi kapatin
echo       veya Ctrl+C basin.
echo.

call npm run electron-dev

pause
