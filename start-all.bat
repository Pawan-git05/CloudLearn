@echo off
title CloudLearn - Full Stack Launcher
color 0B

echo.
echo  ╔══════════════════════════════════════════════════════════════╗
echo  ║                                                              ║
echo  ║              CloudLearn FULL-STACK LAUNCHER                  ║
echo  ║                                                              ║
echo  ╠══════════════════════════════════════════════════════════════╣
echo  ║   Frontend  :  http://localhost:3000   (Next.js)             ║
echo  ║   Backend   :  http://localhost:4000   (Express + tRPC)      ║
echo  ║   Database  :  http://localhost:5555   (Prisma Studio)       ║
echo  ║   DB Host   :  Neon PostgreSQL (Cloud)                       ║
echo  ╚══════════════════════════════════════════════════════════════╝
echo.

:: ─── Step 1: Check if node_modules exist at root ───
if not exist "node_modules" (
    echo  [1/4] Installing root dependencies...
    call npm install
    if errorlevel 1 (
        echo  [ERROR] Root npm install failed!
        pause
        exit /b 1
    )
    echo  [OK] Root dependencies installed.
    echo.
) else (
    echo  [1/4] Root dependencies already installed. Skipping.
    echo.
)

:: ─── Step 2: Check if client node_modules exist ───
if not exist "client\node_modules" (
    echo  [2/4] Installing client dependencies...
    cd client
    call npm install
    if errorlevel 1 (
        echo  [ERROR] Client npm install failed!
        pause
        exit /b 1
    )
    cd ..
    echo  [OK] Client dependencies installed.
    echo.
) else (
    echo  [2/4] Client dependencies already installed. Skipping.
    echo.
)

:: ─── Step 3: Check if server node_modules exist ───
if not exist "server\node_modules" (
    echo  [3/4] Installing server dependencies...
    cd server
    call npm install
    if errorlevel 1 (
        echo  [ERROR] Server npm install failed!
        pause
        exit /b 1
    )
    cd ..
    echo  [OK] Server dependencies installed.
    echo.
) else (
    echo  [3/4] Server dependencies already installed. Skipping.
    echo.
)

:: ─── Step 4: Generate Prisma Client ───
echo  [4/4] Generating Prisma client...
cd server
call npx prisma generate 2>nul
if errorlevel 1 (
    echo  [WARN] Prisma generate had an issue. Retrying...
    timeout /t 2 /nobreak >nul
    call npx prisma generate
    if errorlevel 1 (
        echo  [ERROR] Prisma generate failed! Check your schema.prisma
        pause
        exit /b 1
    )
)
cd ..
echo  [OK] Prisma client generated.
echo.

:: ─── Launch Everything ───
echo  ==============================================================
echo    Launching all services...
echo    Press Ctrl+C to stop all services.
echo  ==============================================================
echo.

call npx concurrently --kill-others-on-fail -n "SERVER,CLIENT,STUDIO" -c "cyan,magenta,yellow" "npm run dev:server" "npm run dev:client" "npm run prisma:studio"

pause
