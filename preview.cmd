@echo off
rem Double-click to preview the site at http://localhost:4174
cd /d "%~dp0"
echo.
echo   Saish Sharma portfolio - local preview
echo   http://localhost:4174
echo   Press Ctrl+C to stop.
echo.
start "" http://localhost:4174/
python -m http.server 4174
