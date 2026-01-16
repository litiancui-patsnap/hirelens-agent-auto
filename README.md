# HireLens Agent Auto - 开箱即用

Boss 直聘自动筛选系统，基于 agent-browser

## 🚀 快速开始

### 1. 安装

```bash
cd agent_auto
npm install
npm install -g agent-browser
agent-browser install
```

### 2. 配置

```bash
cp config.example.json config.json
# 编辑 config.json 设置岗位要求
```

### 3. 运行

```bash
npm run dev
```

**就这么简单！**

## 📋 配置说明

```json
{
  "bossUrl": "https://www.zhipin.com/web/geek/recommend",
  "maxCount": 20,
  "rule": {
    "name": "前端开发工程师",
    "keywords": ["React", "Vue", "TypeScript"],
    "minYears": 3,
    "minEdu": "本科",
    "city": "北京"
  }
}
```

- **bossUrl**: Boss 直聘页面地址
- **maxCount**: 最多评估人数
- **rule.keywords**: 关键词列表（必填）
- **rule.minYears**: 最低工作年限（可选）
- **rule.minEdu**: 最低学历（可选：大专/本科/硕士/博士）
- **rule.city**: 期望城市（可选）

## 🎯 使用流程

1. 运行程序
2. 浏览器自动打开 Boss 直聘
3. **手动登录**（扫码或密码）
4. 等待 30 秒后自动开始扫描
5. 实时显示评分结果
6. 自动生成报告

## 📊 评分规则

- **关键词匹配**: 30分（每个关键词 5分）
- **工作年限**: 20分（5年+ 满分）
- **学历**: 20分（博士满分）
- **城市匹配**: 5分
- **完整度**: 5分

**评级标准**:
- 70+ 分: 优先联系
- 50-69 分: 可考虑
- <50 分: 不匹配

## 📝 报告

报告自动保存在 `reports/` 目录:
- `report-{时间}.json`: 完整数据
- `report-{时间}.csv`: Excel 可读

## ⚠️ 注意事项

1. **首次运行**: 需要手动登录 Boss 直聘
2. **登录状态**: 会话保存，下次运行无需重新登录
3. **运行频率**: 建议每天 1-2 次
4. **候选人数量**: 建议 20-50 人

## 🔧 故障排查

### agent-browser 未安装
```bash
npm install -g agent-browser
agent-browser install
```

### 无法提取候选人
- 等待页面完全加载
- 确认已登录
- Boss 直聘页面结构可能已更新

### 程序卡住
- 按 Ctrl+C 停止
- 重新运行

## ✨ 特性

- ✅ 开箱即用，无需复杂配置
- ✅ 自动等待登录
- ✅ 智能去重
- ✅ 实时显示结果
- ✅ 自动生成报告
- ✅ 纯本地评分，无需 API Key

## 📦 项目结构

```
agent_auto/
├── src/
│   ├── index.ts      # 主程序
│   ├── browser.ts    # 浏览器控制
│   └── scoring.ts    # 评分算法
├── config.json       # 配置文件
└── reports/          # 报告目录
```

## 🎉 开始使用

```bash
cd agent_auto
npm install
npm install -g agent-browser
agent-browser install
cp config.example.json config.json
npm run dev
```

就这么简单！
