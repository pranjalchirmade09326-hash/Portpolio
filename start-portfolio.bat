@echo off
title Pranjal Chirmade - Portfolio Server
color 0B
echo ========================================================
echo   PRANJAL CHIRMADE - FULL-STACK PORTFOLIO (MERN/MySQL)
echo ========================================================
echo.
echo Starting Node.js + Express Backend on Port 5000...
echo.

cd /d "%~dp0backend"
node server.js

pause
