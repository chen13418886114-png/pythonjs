@echo off
setlocal
cd /d "%~dp0"

set "CHROME=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
set "PROFILE=%~dp0chrome-profile"

netstat -ano | findstr ":9222 .*LISTENING" >nul
if errorlevel 1 (
  echo Starting Chrome for Cloudflare verification...
  start "" "%CHROME%" --remote-debugging-port=9222 --remote-allow-origins=* --user-data-dir="%PROFILE%" "https://visas-fr.tlscontact.com/en-us/country/cn/vac/cnSZX2fr"
  timeout /t 6 /nobreak >nul
)

echo.
python "%~dp0pure_http_tlscontact.py" --qr-output "%~dp0payment-qr.png"
echo.
pause
