@echo off
title Project Launcher - Menu to Website
echo ========================================
echo   Welcome to the Project Launcher!
echo ========================================
echo.
echo Opening the menu page in your default browser...
echo.

:: Get the directory of this batch file
cd /d "%~dp0"

:: Open the menu.html file in the default browser
start "" "menu\menu.html"

echo.
echo Menu page is now open in your browser.
echo Click the "Continue" button to view the main website.
echo.
pause
