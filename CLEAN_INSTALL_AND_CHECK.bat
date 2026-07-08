@echo off
setlocal
cd /d "%~dp0"

title Shahid furniture Clean Install

set "NPM_CONFIG_REGISTRY=https://registry.npmjs.org/"
set "NPM_CONFIG_REPLACE_REGISTRY_HOST=never"

echo Cleaning local build and dependency folders...
if exist node_modules rmdir /s /q node_modules
if exist .next rmdir /s /q .next
if exist tsconfig.tsbuildinfo del /f /q tsconfig.tsbuildinfo

echo.
echo Verifying npm cache...
call npm cache verify
if errorlevel 1 (
    echo [ERROR] npm cache verification failed.
    pause
    exit /b 1
)

echo.
echo Installing exact locked dependencies...
call npm ci --registry=https://registry.npmjs.org/ --replace-registry-host=never --no-audit --no-fund
if errorlevel 1 (
    echo [ERROR] npm install failed.
    pause
    exit /b 1
)

echo.
echo Running TypeScript validation...
call npm run check
if errorlevel 1 (
    echo [ERROR] TypeScript validation failed.
    pause
    exit /b 1
)

echo.
echo Clean installation and validation completed successfully.
echo Run START_PROJECT.bat to launch the website.
pause
