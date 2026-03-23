# 📦 OpenClaw Bot Dashboard v1.2.0

## 🚀 快速开始

### 方式一：Git 克隆
```bash
git clone https://github.com/Nobody-git/openclaw-bot-dashboard-enhanced.git
cd openclaw-bot-dashboard-enhanced
npm install
npm run dev
```

### 方式二：直接下载
下载 `openclaw-bot-dashboard-v1.2.0.zip` 并解压，然后运行：
```bash
npm install
npm run dev
```

## ✨ 功能亮点

### 原版功能
- 🤖 Bot 总览 - 监控所有 Agent 状态
- 🧠 模型列表 - 查看和管理模型配置
- 💬 会话管理 - 追踪会话和 Token 使用
- 📊 统计图表 - 可视化数据分析
- 🛠️ 技能管理 - 查看已安装技能
- 🚨 告警中心 - 配置系统告警
- 🎮 像素办公室 - 趣味动画场景

### 增强功能 (v1.2.0)
- 💰 **成本分析** - Token 费用统计和节省建议
- 📜 **实时日志** - 实时查看系统运行日志
- ⚖️ **模型对比** - 并排对比模型性能
- ⌨️ **快捷键** - 8个全局快捷键
- 🔄 **SWR 缓存** - 自动数据刷新
- 💀 **骨架屏** - 优雅的加载体验

## 📂 项目结构

```
openclaw-bot-dashboard-enhanced/
├── app/
│   ├── costs/          # 成本分析
│   ├── logs/           # 实时日志
│   ├── compare/        # 模型对比
│   └── ...             # 其他页面
├── lib/
│   ├── swr-hooks.ts    # 数据缓存
│   ├── toast.tsx       # 消息提示
│   └── shortcuts.ts    # 快捷键
├── CHANGELOG.md        # 更新日志
├── README.md           # 完整文档
└── package.json        # v1.2.0
```

## 🌐 访问地址

启动后访问：
- 首页: http://localhost:3000
- 成本分析: http://localhost:3000/costs
- 实时日志: http://localhost:3000/logs
- 模型对比: http://localhost:3000/compare

## ⌨️ 快捷键

| 按键 | 功能 |
|------|------|
| `R` | 刷新页面 |
| `H` | 返回首页 |
| `M` | 模型列表 |
| `S` | 技能管理 |
| `L` | 日志 |
| `C` | 成本分析 |
| `P` | 像素办公室 |
| `Shift+?` | 帮助 |

## 📊 版本对比

| 功能 | 原版 | 增强版 |
|------|------|--------|
| Bot 总览 | ✅ | ✅ |
| 模型列表 | ✅ | ✅ |
| 会话管理 | ✅ | ✅ |
| **成本分析** | ❌ | ✅ |
| **实时日志** | ❌ | ✅ |
| **模型对比** | ❌ | ✅ |
| **快捷键** | ❌ | ✅ |
| **SWR 缓存** | ❌ | ✅ |
| **骨架屏** | ❌ | ✅ |

## 🙏 致谢

基于 [xmanrui/OpenClaw-bot-review](https://github.com/xmanrui/OpenClaw-bot-review) 项目改进

- **原作者**: [xmanrui](https://github.com/xmanrui)
- **原项目**: https://github.com/xmanrui/OpenClaw-bot-review

## 📄 许可证

MIT License
