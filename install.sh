#!/bin/bash
# OpenClaw Bot Dashboard - 一键安装脚本

set -e

REPO_URL="https://github.com/xmanrui/OpenClaw-bot-review"
INSTALL_DIR="${HOME}/.openclaw/skills/openclaw-bot-review"
NODE_VERSION="18"

echo "🚀 OpenClaw Bot Dashboard 安装脚本"
echo "======================================"
echo ""

# 检查 Node.js
check_node() {
    if ! command -v node &> /dev/null; then
        echo "❌ Node.js 未安装"
        echo "请访问 https://nodejs.org/ 安装 Node.js ${NODE_VERSION}+"
        exit 1
    fi
    
    NODE_CURRENT=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_CURRENT" -lt "$NODE_VERSION" ]; then
        echo "⚠️  Node.js 版本过低 (当前: $(node -v), 需要: ${NODE_VERSION}+)"
        exit 1
    fi
    
    echo "✅ Node.js 版本: $(node -v)"
}

# 检查 Git
check_git() {
    if ! command -v git &> /dev/null; then
        echo "❌ Git 未安装"
        exit 1
    fi
    echo "✅ Git 已安装"
}

# 克隆仓库
clone_repo() {
    echo ""
    echo "📥 正在下载..."
    
    if [ -d "$INSTALL_DIR" ]; then
        echo "⚠️  检测到已安装，是否更新? (y/n)"
        read -r response
        if [ "$response" = "y" ]; then
            cd "$INSTALL_DIR"
            git pull
        else
            echo "取消安装"
            exit 0
        fi
    else
        git clone --depth 1 "$REPO_URL" "$INSTALL_DIR"
        cd "$INSTALL_DIR"
    fi
}

# 安装依赖
install_deps() {
    echo ""
    echo "📦 正在安装依赖..."
    npm install
}

# 启动服务
start_service() {
    echo ""
    echo "🎉 安装完成!"
    echo ""
    echo "启动方式:"
    echo "  1. 开发模式: cd ${INSTALL_DIR} && npm run dev"
    echo "  2. 生产模式: cd ${INSTALL_DIR} && npm run build && npm start"
    echo ""
    echo "访问地址: http://localhost:3000"
    echo ""
    
    read -p "是否立即启动? (y/n): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        echo "🚀 正在启动..."
        npm run dev
    fi
}

# 主流程
main() {
    check_node
    check_git
    clone_repo
    install_deps
    start_service
}

main "$@"
