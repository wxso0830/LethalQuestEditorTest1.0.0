@echo off
echo ==========================================
echo  Hizli Test - Config.json Yukle
echo ==========================================
echo.

REM Ornek config.json var mi kontrol et
if exist "test-config.json" (
    echo Test config bulundu: test-config.json
) else (
    echo [UYARI] test-config.json bulunamadi
    echo Lutfen kendi config.json dosyanizi hazirlayin
)

echo.
echo Dev modunu baslatiyor...
call dev.bat
