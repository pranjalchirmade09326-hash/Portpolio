@echo off
title Pranjal Chirmade - Full-Stack Portfolio
color 0B
echo ========================================================
echo   PRANJAL CHIRMADE - FULL-STACK PORTFOLIO (React + Node)
echo ========================================================
echo.
echo Starting Backend Server on http://localhost:5000...
cd /d "%~dp0backend"
start "Portfolio Backend" cmd /k "npm start"

timeout /t 2 >nul
echo Opening Portfolio in Browser...
start http://localhost:5000
echo.
echo Portfolio is running!
pause
