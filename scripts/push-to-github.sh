#!/bin/bash
# GitHub 推送脚本 - 执行前请确保已创建 GitHub 仓库

set -e

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo "🚀 OpenClaw Bot Dashboard GitHub 推送脚本"
echo "=========================================="
echo ""

# 检查是否提供了仓库地址
if [ -z "$1" ]; then
    echo -e "${RED}❌ 错误: 请提供 GitHub 仓库地址${NC}"
    echo ""
    echo "用法:"
    echo "  ./push-to-github.sh https://github.com/你的用户名/openclaw-bot-dashboard-enhanced.git"
    echo ""
    echo "步骤:"
    echo "  1. 在 https://github.com/new 创建新仓库"
    echo "  2. 复制仓库地址（HTTPS 或 SSH）"
    echo "  3. 运行: ./push-to-github.sh <仓库地址>"
    exit 1
fi

REPO_URL=$1
PROJECT_DIR="/home/clae/.openclaw/workspace/skills/openclaw-bot-review"

cd "$PROJECT_DIR"

# 检查 Git 是否安装
if ! command -v git &> /dev/null; then
    echo -e "${RED}❌ Git 未安装${NC}"
    exit 1
fi

# 配置 Git（如果未配置）
echo "🔧 检查 Git 配置..."
if [ -z "$(git config user.name)" ]; then
    echo -e "${YELLOW}⚠️  Git 用户名未配置${NC}"
    read -p "请输入你的 GitHub 用户名: " username
    git config user.name "$username"
fi

if [ -z "$(git config user.email)" ]; then
    echo -e "${YELLOW}⚠️  Git 邮箱未配置${NC}"
    read -p "请输入你的 GitHub 邮箱: " email
    git config user.email "$email"
fi

echo -e "${GREEN}✅ Git 配置完成:${NC}"
echo "   用户名: $(git config user.name)"
echo "   邮箱: $(git config user.email)"
echo ""

# 添加新的远程仓库
echo "🔗 添加远程仓库..."
git remote add my-origin "$REPO_URL" 2>/dev/null || git remote set-url my-origin "$REPO_URL"
echo -e "${GREEN}✅ 远程仓库已设置:${NC} $REPO_URL"
echo ""

# 检查修改
echo "📁 检查文件变更..."
if [ -n "$(git status --porcelain)" ]; then
    echo "发现以下变更:"
    git status --short
    echo ""
    
    read -p "是否提交所有变更? (y/n): " confirm
    if [ "$confirm" = "y" ]; then
        git add -A
        git commit -m "feat: enhance dashboard with cost analysis, logs, comparison and shortcuts

- Add cost analysis module with token usage tracking
- Add real-time logs with filtering and search
- Add model comparison with 5 metrics
- Add global keyboard shortcuts
- Add SWR caching for better performance
- Add skeleton screens for loading states
- Add toast notifications
- Add ESLint and Prettier configuration

Version: 1.2.0"
        echo -e "${GREEN}✅ 变更已提交${NC}"
    else
        echo -e "${YELLOW}⚠️  已取消提交${NC}"
        exit 0
    fi
else
    echo -e "${GREEN}✅ 没有待提交的变更${NC}"
fi
echo ""

# 推送到 GitHub
echo "📤 推送到 GitHub..."
git push my-origin main --force
echo ""

# 显示结果
echo -e "${GREEN}🎉 推送成功!${NC}"
echo ""
echo "📎 项目地址:"
echo "   $REPO_URL"
echo ""
echo "📝 下一步:"
echo "   1. 访问 $REPO_URL 查看代码"
echo "   2. 在 GitHub 上创建 Release (可选)"
echo "   3. 上传 dist/openclaw-bot-dashboard-v1.2.0.zip 到 Release"
echo "   4. 分享项目链接给其他人!"
echo ""
echo "💡 分享文案:"
echo '   🚀 分享一个超实用的 OpenClaw 监控仪表盘增强版！'
echo '   新增：成本分析、实时日志、模型对比、快捷键...'
echo "   $REPO_URL"
