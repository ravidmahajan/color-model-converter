@echo off
echo Starting Color Model Converter Server...
echo.
echo Server will be available at: http://localhost:8000
echo Application URL: http://localhost:8000/index.html
echo.
echo Press Ctrl+C to stop the server
echo.
cd /d "%~dp0"
echo Current directory: %CD%
echo.
python -m http.server 8000
pause

