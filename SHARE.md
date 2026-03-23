# 📤 分享指南

## 分享方式

### 1. GitHub 分享（推荐）

创建新的 GitHub 仓库：

```bash
# 1. 在 GitHub 创建新仓库
# 2. 推送代码
git remote add origin https://github.com/your-username/openclaw-bot-dashboard-enhanced.git
git branch -M main
git push -u origin main

# 3. 创建 Release
git tag v1.2.0
git push origin v1.2.0
```

分享链接格式：
```
https://github.com/your-username/openclaw-bot-dashboard-enhanced
```

### 2. 压缩包分享

运行打包脚本：
```bash
chmod +x scripts/release.sh
./scripts/release.sh
```

生成的文件：
```
dist/
├── openclaw-bot-dashboard-v1.2.0.zip     # Windows/Mac/Linux 通用
└── openclaw-bot-dashboard-v1.2.0.tar.gz  # Linux/Mac 推荐
```

分享方式：
- 上传到网盘（百度网盘、Google Drive、Dropbox）
- 通过邮件发送
- 上传到文件分享服务

### 3. npm 发布

```bash
# 1. 登录 npm
npm login

# 2. 发布
npm publish --access public

# 3. 用户安装方式
npx openclaw-bot-dashboard-enhanced
```

### 4. ClawHub 技能市场

参考：https://clawhub.com/docs/publish

```bash
# 1. 打包技能
npx clawhub pack

# 2. 发布
npx clawhub publish

# 3. 用户安装
npx skills add your-username/openclaw-bot-dashboard-enhanced
```

---

## 📝 分享文案模板

### 中文模板

```
🚀 分享一个超实用的 OpenClaw 监控仪表盘！

基于 xmanrui 的开源项目改进，新增了很多实用功能：

✨ 新增功能：
• 💰 成本分析 - Token 费用一目了然
• 📜 实时日志 - 实时查看系统运行状态  
• ⚖️ 模型对比 - 选择最优模型
• ⌨️ 快捷键 - 8个快捷键提升效率
• 🔄 SWR 缓存 - 自动刷新数据
• 💀 骨架屏 - 告别白屏

原版功能全保留：
• Bot 管理、模型列表、会话管理
• 统计图表、技能管理、告警中心
• 像素办公室、主题切换、国际化

📦 安装：
npx skills add your-username/openclaw-bot-dashboard-enhanced

🔗 项目地址：
https://github.com/your-username/openclaw-bot-dashboard-enhanced

欢迎 Star ⭐ 和反馈！
```

### English Template

```
🚀 Sharing an enhanced OpenClaw Dashboard!

Based on xmanrui's openclaw-bot-review project with new features:

✨ What's New:
• 💰 Cost Analysis - Token usage tracking
• 📜 Real-time Logs - Live system monitoring
• ⚖️ Model Comparison - Compare 5 metrics side-by-side
• ⌨️ Keyboard Shortcuts - 8 shortcuts for faster navigation
• 🔄 SWR Caching - Auto-refresh with deduplication
• 💀 Skeleton Screens - Better loading experience

Original features preserved:
• Bot management, model list, sessions
• Statistics, skills, alerts
• Pixel office, themes, i18n

📦 Install:
npx skills add your-username/openclaw-bot-dashboard-enhanced

🔗 Repo:
https://github.com/your-username/openclaw-bot-dashboard-enhanced

Star ⭐ & feedback welcome!
```

---

## 🎯 分享渠道

### 技术社区
- V2EX: https://www.v2ex.com/
- 掘金: https://juejin.cn/
- 知乎: https://www.zhihu.com/
- CSDN: https://blog.csdn.net/

### 开发者平台
- GitHub Trending
- Product Hunt
- Hacker News
- Reddit r/selfhosted

### 社交媒体
- Twitter/X
- 微信公众号
- 小红书
- Bilibili

### 即时通讯
- Discord 服务器
- Telegram 群组
- 飞书群
- 微信群

---

## 📊 分享前检查清单

- [ ] 代码已提交到 Git
- [ ] 版本号已更新
- [ ] CHANGELOG.md 已更新
- [ ] README.md 包含安装说明
- [ ] 许可证信息正确 (MIT)
- [ ] 原作者致谢已添加
- [ ] 测试通过 `npm run check-all`
- [ ] 打包文件已生成
- [ ] 分享文案已准备

---

## 🔗 相关链接

- 原项目: https://github.com/xmanrui/OpenClaw-bot-review
- OpenClaw: https://github.com/openclaw/openclaw
- ClawHub: https://clawhub.com
