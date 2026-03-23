# 🚀 OpenClaw Bot Dashboard (Enhanced)

> 基于 [xmanrui/OpenClaw-bot-review](https://github.com/xmanrui/OpenClaw-bot-review) 改进的增强版

## 📦 安装方式

### 方式 1: 通过 Git 克隆
```bash
git clone https://github.com/your-username/openclaw-bot-dashboard-enhanced.git
cd openclaw-bot-dashboard-enhanced
npm install
npm run dev
```

### 方式 2: 通过 npx 直接运行
```bash
npx openclaw-bot-dashboard-enhanced
```

### 方式 3: 通过技能市场安装
```bash
npx skills add your-username/openclaw-bot-dashboard-enhanced
```

### 方式 4: Docker 部署
```bash
docker pull your-username/openclaw-bot-dashboard-enhanced
docker run -p 3000:3000 your-username/openclaw-bot-dashboard-enhanced
```

---

## ✨ 改进亮点

| 功能 | 原版 | 增强版 |
|------|------|--------|
| Bot 总览 | ✅ | ✅ |
| 模型列表 | ✅ | ✅ |
| 会话管理 | ✅ | ✅ |
| **成本分析** | ❌ | ✅ 新增 |
| **实时日志** | ❌ | ✅ 新增 |
| **模型对比** | ❌ | ✅ 新增 |
| **快捷键** | ❌ | ✅ 新增 |
| **SWR 缓存** | ❌ | ✅ 新增 |
| **骨架屏** | ❌ | ✅ 新增 |

---

## 🚀 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 访问 http://localhost:3000
```

---

## 🌐 新增页面

- `/costs` - 成本分析
- `/logs` - 实时日志  
- `/compare` - 模型对比

---

## ⌨️ 快捷键

| 按键 | 功能 |
|------|------|
| `R` | 刷新 |
| `H` | 首页 |
| `M` | 模型列表 |
| `C` | 成本分析 |
| `L` | 日志 |
| `Shift+?` | 帮助 |

---

## 🙏 致谢

- **原作者**: [xmanrui](https://github.com/xmanrui)
- **原项目**: [OpenClaw-bot-review](https://github.com/xmanrui/OpenClaw-bot-review)

---

## 📄 许可证

MIT License
