#!/bin/bash
# 发布脚本 - 打包分享

set -e

VERSION=$(grep '"version"' package.json | head -1 | sed 's/.*"version": "\(.*\)".*/\1/')
PACKAGE_NAME="openclaw-bot-dashboard-v${VERSION}"
DIST_DIR="dist"

echo "📦 打包分享"
echo "============"
echo "版本: ${VERSION}"
echo ""

# 创建发布目录
mkdir -p ${DIST_DIR}

# 复制必要文件
echo "📁 复制文件..."
rsync -av --exclude='.git' \
          --exclude='node_modules' \
          --exclude='.next' \
          --exclude='${DIST_DIR}' \
          --exclude='*.log' \
          ./ ${DIST_DIR}/${PACKAGE_NAME}/

# 创建压缩包
echo "🗜️  创建压缩包..."
cd ${DIST_DIR}
zip -r ${PACKAGE_NAME}.zip ${PACKAGE_NAME}
tar -czf ${PACKAGE_NAME}.tar.gz ${PACKAGE_NAME}

echo ""
echo "✅ 打包完成!"
echo ""
echo "文件列表:"
ls -lh ${PACKAGE_NAME}.*
echo ""
echo "分享方式:"
echo "1. 直接分享压缩包: ${DIST_DIR}/${PACKAGE_NAME}.zip"
echo "2. 上传到 GitHub Release"
echo "3. 发布到 npm: npm publish"
echo ""
