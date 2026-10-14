@echo off
setlocal

cd /d "%~dp0"
set "PORT=4400"
set "APP_URL=http://localhost:%PORT%/web"

echo Building ClinicFlow HMS for production...
call npm run web:build
if errorlevel 1 (
  echo.
  echo Build failed. Server not started.
  exit /b 1
)

echo.
echo Starting ClinicFlow HMS on %APP_URL%
echo.

start "" powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$url='%APP_URL%';" ^
  "for ($i = 0; $i -lt 90; $i++) {" ^
  "  try {" ^
  "    $response = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 2;" ^
  "    if ($response.StatusCode -ge 200 -and $response.StatusCode -lt 500) {" ^
  "      Start-Process $url;" ^
  "      exit 0" ^
  "    }" ^
  "  } catch {}" ^
  "  Start-Sleep -Seconds 1" ^
  "}" ^
  "Start-Process $url"

call npm run web:start
