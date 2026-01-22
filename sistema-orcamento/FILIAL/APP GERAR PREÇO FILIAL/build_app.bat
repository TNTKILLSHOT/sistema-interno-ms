@echo off
title Build - SM Orçamentos Pro — Filial (Zero Instalação)
echo =======================================================
echo  SM Orçamentos Pro — Filial  |  Build Automático
echo =======================================================
echo.

set PROJ=%~dp0

echo [1/4] Ativando modo desenvolvedor (se necessario)...
powershell -Command "if (-not (Get-ItemProperty -Path 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\AppModelUnlock' -Name 'AllowDevelopmentWithoutDevLicense' -ErrorAction SilentlyContinue)) { Start-Process cmd -Verb RunAs -ArgumentList '/c reg add HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\AppModelUnlock /t REG_DWORD /f /v AllowDevelopmentWithoutDevLicense /d 1' }"

echo [2/4] Limpando cache do Electron Builder...
powershell -Command "Remove-Item -Recurse -Force \"$env:LocalAppData\electron-builder\" -ErrorAction SilentlyContinue"

cd /d "%PROJ%"
echo [3/4] Instalando dependencias (npm install)...
call npm install

echo [4/4] Gerando executavel (npx electron-builder)...
call npx electron-builder

echo.
echo =======================================================
echo ✅ Concluido! O executavel esta em: "%PROJ%\dist"
echo =======================================================
pause
