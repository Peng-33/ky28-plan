@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ==================================================
echo   28考研周计划助手 - 手机局域网访问服务
echo ==================================================
echo.
echo 请确保你的 iPhone / Pixel 与本电脑连接同一个 Wi-Fi，
echo 然后在手机浏览器（Safari / Chrome）打开以下地址：
echo.
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /i "IPv4"') do (
    for /f "tokens=* delims= " %%b in ("%%a") do (
        echo   http://%%b:8080
    )
)
echo.
echo 电脑本机访问： http://localhost:8080
echo （关闭此窗口即可停止服务）
echo ==================================================
echo.
python -m http.server 8080 --bind 0.0.0.0
pause
