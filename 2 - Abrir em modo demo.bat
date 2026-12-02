@echo off
setlocal
set "APP=%~dp0index.html"
for %%F in ("%APP%") do set "APP=%%~fF"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$u=([uri]'%APP%').AbsoluteUri + '?demo=1'; Start-Process 'C:\Program Files\Google\Chrome\Application\chrome.exe' -ArgumentList '--new-window',$u"
