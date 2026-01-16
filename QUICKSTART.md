# 🚀 5分钟快速开始

## Windows 用户

### 1. 安装 agent-browser（仅首次）
```bash
npm install -g agent-browser
agent-browser install
```

### 2. 双击运行
```
start.bat
```

### 3. 首次运行会提示编辑配置
打开 `config.json`，修改：
- `keywords`: 你要找的技能关键词
- `minYears`: 最低工作年限
- `city`: 期望城市

### 4. 再次运行
```
start.bat
```

### 5. 登录
- 浏览器会自动打开
- 扫码或密码登录 Boss 直聘
- 等待 30 秒自动开始

### 6. 查看报告
打开 `reports` 文件夹，查看 CSV 文件

---

## Mac/Linux 用户

### 1. 安装 agent-browser（仅首次）
```bash
npm install -g agent-browser
agent-browser install
```

### 2. 运行
```bash
./start.sh
```

### 3. 首次运行会提示编辑配置
编辑 `config.json`

### 4. 再次运行
```bash
./start.sh
```

---

## 配置示例

### 前端开发
```json
{
  "rule": {
    "name": "前端开发",
    "keywords": ["React", "Vue", "TypeScript"],
    "minYears": 3,
    "minEdu": "本科",
    "city": "北京"
  }
}
```

### 后端开发
```json
{
  "rule": {
    "name": "后端开发",
    "keywords": ["Java", "Spring", "MySQL", "Redis"],
    "minYears": 5,
    "minEdu": "本科",
    "city": "上海"
  }
}
```

### 产品经理
```json
{
  "rule": {
    "name": "产品经理",
    "keywords": ["需求分析", "原型设计", "Axure", "项目管理"],
    "minYears": 3,
    "minEdu": "本科",
    "city": "深圳"
  }
}
```

---

## 常见问题

### Q: 需要 API Key 吗？
A: **不需要！** 完全本地评分，开箱即用。

### Q: 会自动联系候选人吗？
A: **不会。** 只评分和生成报告，不会自动操作。

### Q: 登录状态会保存吗？
A: **会。** 首次登录后，下次运行无需重新登录。

### Q: 多久运行一次？
A: 建议每天 1-2 次，避免频繁操作。

---

## 就这么简单！

1. 安装 agent-browser
2. 双击 start.bat（或运行 start.sh）
3. 登录 Boss 直聘
4. 等待自动完成
5. 查看报告

**5分钟搞定！**
