@echo off
chcp 65001 >nul
echo.
echo ╔═══════════════════════════════════════╗
echo ║  HireLens Agent - 一键启动            ║
echo ╚═══════════════════════════════════════╝
echo.

if not exist "node_modules" (
    echo 📦 首次运行，正在安装依赖...
    call npm install
    echo.
)

if not exist "config.json" (
    echo ⚙️  创建配置文件...
    copy config.example.json config.json
    echo.
    echo ⚠️  请先编辑 config.json 设置岗位要求
    echo.
    pause
    exit
)

echo 🚀 启动 Agent...
echo.
call npm run dev
