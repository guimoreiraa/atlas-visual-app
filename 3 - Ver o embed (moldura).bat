@echo off
setlocal
set "APP=%~dp0embed.html"
for %%F in ("%APP%") do set "APP=%%~fF"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$u=([uri]'%APP%').AbsoluteUri; Start-Process 'C:\Program Files\Google\Chrome\Application\chrome.exe' -ArgumentList '--new-window',$u"
