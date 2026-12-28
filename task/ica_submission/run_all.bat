@echo off
setlocal
cd /d "%~dp0"

set "PYTHON_BIN=python"
where py >nul 2>nul && set "PYTHON_BIN=py -3"

echo [1/2] Installing required packages...
%PYTHON_BIN% -m pip install -r requirements.txt
if errorlevel 1 goto :failed

echo [2/2] Capturing a fresh token and submitting...
%PYTHON_BIN% run_all.py %*
if errorlevel 1 goto :failed

echo Completed. See response.txt for the server response.
pause
exit /b 0

:failed
set "FAIL_CODE=%errorlevel%"
echo Failed with exit code %FAIL_CODE%.
pause
exit /b %FAIL_CODE%
