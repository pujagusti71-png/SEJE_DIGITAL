@echo off
REM Installation and startup script for Task Manager BFF Application (Windows)

echo.
echo ================================
echo Task Manager - BFF Application
echo Installation ^& Setup Script (Windows)
echo ================================
echo.

REM Check Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js not found. Please install Node.js v14+
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
echo [OK] Node.js installed: %NODE_VERSION%

REM Check npm
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] npm not found
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('npm -v') do set NPM_VERSION=%%i
echo [OK] npm installed: %NPM_VERSION%

REM Check PostgreSQL
where psql >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [WARNING] PostgreSQL not found. Make sure it's installed separately.
) else (
    for /f "tokens=*" %%i in ('psql --version') do set PG_VERSION=%%i
    echo [OK] PostgreSQL installed: %PG_VERSION%
)

echo.
echo ================================
echo Setting up Backend
echo ================================
echo.

cd backend
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Cannot find backend directory
    pause
    exit /b 1
)

REM Create .env if not exists
if not exist .env (
    echo [OK] Creating .env from .env.example
    copy .env.example .env >nul
    echo [WARNING] Please edit backend\.env with your PostgreSQL credentials
) else (
    echo [OK] .env file already exists
)

REM Install backend dependencies
echo [INSTALLING] Backend dependencies...
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Failed to install backend dependencies
    pause
    exit /b 1
)

echo.
echo ================================
echo Setting up Frontend
echo ================================
echo.

cd ..\frontend
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Cannot find frontend directory
    pause
    exit /b 1
)

REM Install frontend dependencies
echo [INSTALLING] Frontend dependencies...
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Failed to install frontend dependencies
    pause
    exit /b 1
)

cd ..

echo.
echo ================================
echo Setup Complete!
echo ================================
echo.

echo Next steps:
echo.
echo 1. Configure your .env file:
echo    - Edit backend\.env
echo    - Set PostgreSQL credentials
echo.
echo 2. Initialize database:
echo    - Create database: createdb task_manager
echo    - Initialize schema: psql -U postgres -d task_manager -f backend\db\schema.sql
echo.
echo 3. Start the application:
echo.
echo    Terminal 1 - Backend:
echo    cd backend ^&^& npm start
echo.
echo    Terminal 2 - Frontend:
echo    cd frontend ^&^& npm start
echo.
echo 4. Open your browser:
echo    http://localhost:3000
echo.
echo ================================
echo Documentation
echo ================================
echo.
echo - README.md              - Project overview
echo - API_DOCUMENTATION.md   - API reference
echo - SETUP.md              - Installation guide
echo - QUICK_REFERENCE.md    - Quick start guide
echo.
echo ================================
echo.

pause
