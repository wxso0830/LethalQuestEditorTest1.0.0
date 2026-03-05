@echo off
echo ==========================================
echo  Dependency Sorunlarini Duzelt
echo ==========================================
echo.

cd frontend
if %ERRORLEVEL% NEQ 0 (
    echo [HATA] frontend klasoru bulunamadi!
    pause
    exit /b 1
)

echo [1/4] Eski dosyalari temizleniyor...
if exist node_modules (
    rmdir /s /q node_modules
    echo node_modules silindi
)
if exist package-lock.json (
    del /f package-lock.json
    echo package-lock.json silindi
)

echo.
echo [2/4] npm cache temizleniyor...
call npm cache clean --force

echo.
echo [3/4] Bagimliliklari kuruluyor (--legacy-peer-deps ile)...
call npm install --legacy-peer-deps
if %ERRORLEVEL% NEQ 0 (
    echo [HATA] Kurulum basarisiz!
    pause
    exit /b 1
)

echo.
echo [4/4] Electron bagimliliklari kontrol ediliyor...
call npm list electron
if %ERRORLEVEL% NEQ 0 (
    echo Electron eksik, yukleniyor...
    call npm install --save-dev electron@28.0.0 --legacy-peer-deps
)

echo.
echo ==========================================
echo  KURULUM TAMAMLANDI!
echo ==========================================
echo.
echo Simdi dev.bat calistirabilirsiz
echo.
pause
