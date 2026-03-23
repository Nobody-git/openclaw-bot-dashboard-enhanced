---
name: openclaw-bot-review
description: A lightweight web dashboard for viewing all your OpenClaw Bots/Agents/Models/Sessions status at a glance. Forked and enhanced from https://github.com/xmanrui/OpenClaw-bot-review
license: MIT
---

# OpenClaw Bot Review (Enhanced)

> 🚀 **基于 https://github.com/xmanrui/OpenClaw-bot-review 项目改进而来**

---

## 📋 项目声明

本技能是 [OpenClaw-bot-review](https://github.com/xmanrui/OpenClaw-bot-review) 项目的**增强版本**，在保留原版所有功能的基础上，进行了以下改进：

### ✨ 改进内容 (Enhancements)

#### v1.1.0 - 性能与体验优化
| 改进项 | 说明 |
|--------|------|
| 🔄 **SWR 数据缓存** | 自动刷新、数据去重、错误重试 |
| 💀 **骨架屏加载** | Shimmer 动画，告别白屏 |
| 🍞 **Toast 提示** | 优雅的操作反馈，替代 alert |
| 🛠️ **ESLint + Prettier** | 代码规范，提升可维护性 |

#### v1.2.0 - 功能增强
| 改进项 | 说明 |
|--------|------|
| 💰 **成本分析模块** | Token 费用统计、按模型分组、节省建议 |
| 📜 **实时日志流** | 模拟实时日志、级别过滤、搜索导出 |
| ⚖️ **模型性能对比** | 5项指标对比、智能推荐、评分系统 |
| ⌨️ **全局快捷键** | 8个快捷键支持，提升操作效率 |

---

## 🎯 原版功能 (Original Features)

- 🤖 **Bot 总览** - 卡片墙展示所有 Agent
- 🧠 **模型列表** - Provider/模型配置详情
- 💬 **会话管理** - 类型识别、Token 统计
- 📊 **统计图表** - Token 消耗趋势
- 🛠️ **技能管理** - 已安装技能列表
- 🚨 **告警中心** - 告警规则配置
- 🌐 **Gateway 健康** - 实时状态检测
- 🧪 **平台测试** - 连通性测试
- 🎮 **像素办公室** - 动画场景
- 🌙 **主题切换** - 深色/浅色模式
- 🌐 **国际化** - 中英繁三语支持

---

## 🆕 新增功能 (New Features)

### 💰 成本分析 `/costs`
- Token 消耗统计（Input/Output）
- 按模型分组费用统计
- 时间范围切换（今日/本周/本月）
- 费用进度条可视化
- 数据导出（JSON）
- 节省建议

### 📜 实时日志 `/logs`
- 模拟实时日志生成（1秒间隔）
- 日志级别过滤（INFO/WARN/ERROR/SUCCESS）
- 关键词搜索
- 自动滚动/手动滚动切换
- 日志导出（JSON）
- 最大保留 500 条

### ⚖️ 模型对比 `/compare`
- 并排对比两个模型
- 5项核心指标对比（上下文、响应时间、成功率、费用等）
- 自动评分系统
- 获胜方高亮显示
- 智能选择建议

### ⌨️ 全局快捷键
| 按键 | 功能 |
|------|------|
| `R` | 刷新页面 |
| `H` | 返回首页 |
| `M` | 打开模型列表 |
| `S` | 打开技能管理 |
| `L` | 打开日志 |
| `C` | 打开成本分析 |
| `P` | 打开像素办公室 |
| `Shift+?` | 快捷键帮助 |
| `Esc` | 关闭弹窗/返回 |

---

## 🛠️ 技术栈

- **框架**: Next.js 16 + React 19
- **样式**: Tailwind CSS 4
- **语言**: TypeScript 5
- **数据**: SWR (新增)
- **提示**: Sonner (新增)

---

## 🚀 快速开始

### 启动开发服务器
```bash
cd /home/clae/.openclaw/workspace/skills/openclaw-bot-review
npm install
npm run dev
```

访问 http://localhost:3000

### 新增页面
```
http://localhost:3000/costs    # 成本分析
http://localhost:3000/logs     # 实时日志
http://localhost:3000/compare  # 模型对比
```

---

## 📁 项目结构

```
openclaw-bot-review/
├── app/
│   ├── costs/page.tsx          # [新增] 成本分析
│   ├── logs/page.tsx           # [新增] 实时日志
│   ├── compare/page.tsx        # [新增] 模型对比
│   ├── keyboard-shortcuts.tsx  # [新增] 快捷键
│   ├── components/
│   │   └── skeletons.tsx       # [新增] 骨架屏
│   ├── ...                     # 原版页面
├── lib/
│   ├── swr-hooks.ts            # [新增] SWR 配置
│   ├── toast.tsx               # [新增] Toast 组件
│   ├── shortcuts.ts            # [新增] 快捷键 Hook
│   └── ...                     # 原版工具
├── .eslintrc.json              # [新增] ESLint 配置
├── .prettierrc                 # [新增] Prettier 配置
├── CHANGELOG.md                # [新增] 更新日志
└── ...                         # 原版配置
```

---

## 📊 版本对比

| 功能 | 原版 | 增强版 (本技能) |
|------|------|----------------|
| Bot 总览 | ✅ | ✅ |
| 模型列表 | ✅ | ✅ |
| 会话管理 | ✅ | ✅ |
| 统计图表 | ✅ | ✅ |
| 技能管理 | ✅ | ✅ |
| 告警中心 | ✅ | ✅ |
| 像素办公室 | ✅ | ✅ |
| **成本分析** | ❌ | ✅ 新增 |
| **实时日志** | ❌ | ✅ 新增 |
| **模型对比** | ❌ | ✅ 新增 |
| **快捷键** | ❌ | ✅ 新增 |
| **SWR 缓存** | ❌ | ✅ 新增 |
| **骨架屏** | ❌ | ✅ 新增 |
| **Toast** | ❌ | ✅ 新增 |

---

## 🙏 致谢

感谢 [xmanrui](https://github.com/xmanrui) 创建的原始项目 [OpenClaw-bot-review](https://github.com/xmanrui/OpenClaw-bot-review)，为本技能提供了优秀的基础架构和设计理念。

---

## 📄 许可证

MIT License - 与原版项目保持一致

---

## 🔗 相关链接

- **原版项目**: https://github.com/xmanrui/OpenClaw-bot-review
- **OpenClaw**: https://github.com/openclaw/openclaw
