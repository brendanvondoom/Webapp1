@echo off
cd /d "%~dp0"
REM Run without using npm.ps1 so it works when PowerShell blocks scripts.
node scripts\run-dev.mjs
pause
