@echo off
:: Batch wrapper for USB wipe tool
:: Forces PowerShell to run with admin rights

:: Check if running as Admin
net session >nul 2>&1
if %errorLevel% neq 0 (
echo Requesting administrator access...
powershell -Command "Start-Process '%~f0' -Verb runAs"
exit /b
)

:: Run PowerShell script using a relative path
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0usb.ps1"

pause