@echo off
cd /d "%~dp0"
REM Use npm.cmd so PowerShell execution policy is not required
npm.cmd run dev
pause
