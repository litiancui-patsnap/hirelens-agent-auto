#!/bin/bash

echo ""
echo "╔═══════════════════════════════════════╗"
echo "║  HireLens Agent - 一键启动            ║"
echo "╚═══════════════════════════════════════╝"
echo ""

if [ ! -d "node_modules" ]; then
    echo "📦 首次运行，正在安装依赖..."
    npm install
    echo ""
fi

if [ ! -f "config.json" ]; then
    echo "⚙️  创建配置文件..."
    cp config.example.json config.json
    echo ""
    echo "⚠️  请先编辑 config.json 设置岗位要求"
    echo ""
    exit 1
fi

echo "🚀 启动 Agent..."
echo ""
npm run dev
