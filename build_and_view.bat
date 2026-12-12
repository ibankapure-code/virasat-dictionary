@echo off
cd /d "%~dp0"
python scripts\build.py
if errorlevel 1 (
  echo.
  echo Something needs fixing - see the messages above.
  pause
  exit /b 1
)
start "" "%~dp0docs\index.html"
