@echo off
echo ==========================================
echo  Tam Temizlik ve Kurulum
echo ==========================================
echo.

cd frontend
if %ERRORLEVEL% NEQ 0 (
    echo [HATA] frontend klasoru bulunamadi!
    pause
    exit /b 1
)

echo [1/5] node_modules siliniyor...
if exist node_modules (
    rmdir /s /q node_modules
    echo Silindi: node_modules
)

echo [2/5] package-lock.json siliniyor...
if exist package-lock.json (
    del /f package-lock.json
    echo Silindi: package-lock.json
)

echo [3/5] npm cache temizleniyor...
call npm cache clean --force

echo.
echo [4/5] Bagimliliklari yeniden kuruluyor...
echo (Bu 2-5 dakika surebilir, lutfen bekleyin)
echo.
call npm install --legacy-peer-deps --verbose
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [HATA] Kurulum basarisiz!
    echo.
    echo Alternatif cozum:
    echo 1. Node.js v20 yukleyin: https://nodejs.org
    echo 2. PowerShell'i kapat-ac
    echo 3. Bu dosyayi tekrar calistirin
    echo.
    pause
    exit /b 1
)

echo.
echo [5/5] Kurulum dogrulamasi...
if exist node_modules (
    echo [OK] node_modules olusturuldu
) else (
    echo [HATA] node_modules olusturulamadi!
    pause
    exit /b 1
)

echo.
echo ==========================================
echo  KURULUM BASARILI!
echo ==========================================
echo.
echo Simdi test edin:
echo   npm start
echo.
pause
