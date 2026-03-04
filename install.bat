@echo off
echo ==========================================
echo  Legendary Gaming - Lethal Quests Editor
echo  Kurulum Baslaniyor...
echo ==========================================
echo.

REM Node.js kontrolu
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [HATA] Node.js bulunamadi!
    echo Lutfen nodejs.org adresinden Node.js yukleyin.
    pause
    exit /b 1
)

echo [1/3] Node.js bulundu: 
node --version
echo.

echo [2/3] Frontend klasorune gidiliyor...
cd frontend
if %ERRORLEVEL% NEQ 0 (
    echo [HATA] frontend klasoru bulunamadi!
    pause
    exit /b 1
)

echo [3/3] Bagimliliklari yukleniyor (bu birkaç dakika surebilir)...
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo [HATA] Yukleme basarisiz!
    pause
    exit /b 1
)

echo.
echo ==========================================
echo  KURULUM TAMAMLANDI!
echo ==========================================
echo.
echo Simdi dev.bat veya build.bat calistirabilirsiniz
echo.
pause
