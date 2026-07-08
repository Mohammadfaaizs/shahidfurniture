@echo off
setlocal
cd /d "%~dp0"

title Shahid furniture Premium Frontend

echo.
echo ============================================================
echo   SHAHID FURNITURE - PREMIUM FRONTEND
echo ============================================================
echo.

where node >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed or is not available in PATH.
    echo Install the current Node.js LTS version, reopen this folder, and run this file again.
    pause
    exit /b 1
)

where npm >nul 2>&1
if errorlevel 1 (
    echo [ERROR] npm is not available in PATH.
    echo Reinstall Node.js, reopen this folder, and run this file again.
    pause
    exit /b 1
)

set "NPM_CONFIG_REGISTRY=https://registry.npmjs.org/"
set "NPM_CONFIG_REPLACE_REGISTRY_HOST=never"

echo Node:
node --version
echo npm:
npm --version
echo.

if not exist "node_modules\next\dist\bin\next" (
    echo [1/2] Installing project dependencies from the public npm registry...
    call npm ci --registry=https://registry.npmjs.org/ --replace-registry-host=never --no-audit --no-fund
    if errorlevel 1 (
        echo.
        echo [ERROR] Dependency installation failed.
        echo Check your internet connection and make sure registry.npmjs.org is reachable.
        pause
        exit /b 1
    )
) else (
    echo [1/2] Dependencies are already installed.
)

echo.
echo [2/2] Starting the Next.js development server...
echo Open http://localhost:3000 in your browser.
echo Press Ctrl+C in this window to stop the server.
echo.

call npm run dev
set "EXIT_CODE=%ERRORLEVEL%"

if not "%EXIT_CODE%"=="0" (
    echo.
    echo [ERROR] The development server exited with code %EXIT_CODE%.
    pause
)

exit /b %EXIT_CODE%
