@echo off
chcp 65001 >nul
start "OfferCatcher AI Server" /min cmd /c "node \"%~dp0local-server.js\""
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:4173/"
echo OfferCatcher AI 服务已启动。关闭标题为 "OfferCatcher AI Server" 的窗口即可停止。
timeout /t 3 /nobreak >nul
