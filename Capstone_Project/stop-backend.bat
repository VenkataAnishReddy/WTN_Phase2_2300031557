@echo off
title Stop ShopEase Services
echo Stopping ShopEase services on ports 5175, 9161, and 9100-9107...
for %%P in (5175 9161 9100 9101 9102 9103 9104 9105 9106 9107) do (
    for /f "tokens=5" %%A in ('netstat -ano ^| findstr ":%%P " ^| findstr LISTENING') do (
        echo Stopping PID %%A on port %%P
        taskkill /F /PID %%A >nul 2>&1
    )
)
echo Done!
pause
