@echo off
chcp 65001 >nul
echo.
echo ╔═══════════════════════════════════════╗
echo ║  环境检查                             ║
echo ╚═══════════════════════════════════════╝
echo.

echo 检查 Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 未安装 Node.js
    echo 请访问 https://nodejs.org/ 下载安装
    pause
    exit /b 1
) else (
    node --version
    echo ✅ Node.js 已安装
)
echo.

echo 检查 npm...
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm 不可用
    pause
    exit /b 1
) else (
    npm --version
    echo ✅ npm 已安装
)
echo.

echo 检查 agent-browser...
agent-browser --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ⚠️  未安装 agent-browser
    echo.
    echo 正在安装...
    call npm install -g agent-browser
    call agent-browser install
    echo.
    echo ✅ agent-browser 安装完成
) else (
    echo ✅ agent-browser 已安装
)
echo.

echo ╔═══════════════════════════════════════╗
echo ║  环境检查完成！                       ║
echo ╚═══════════════════════════════════════╝
echo.
echo 现在可以运行 start.bat 启动程序
echo.
pause
