#!/bin/bash

# KimiAgent+ 网站一键部署脚本
# 使用方法: ./deploy.sh YOUR_GITHUB_USERNAME

set -e

USERNAME=$1

if [ -z "$USERNAME" ]; then
    echo "❌ 错误: 请提供 GitHub 用户名"
    echo "用法: ./deploy.sh YOUR_GITHUB_USERNAME"
    exit 1
fi

echo "🚀 开始部署 KimiAgent+ 网站..."
echo "📦 GitHub 用户名: $USERNAME"

# 检查 git 是否安装
if ! command -v git &> /dev/null; then
    echo "❌ 错误: 未安装 Git，请先安装 Git"
    exit 1
fi

# 检查是否已经初始化
cd "$(dirname "$0")"

if [ -d ".git" ]; then
    echo "⚠️  检测到已有 Git 仓库"
    read -p "是否重新初始化? (y/N): " confirm
    if [[ $confirm == [yY] ]]; then
        rm -rf .git
    else
        echo "取消部署"
        exit 0
    fi
fi

echo ""
echo "📋 步骤 1/5: 初始化 Git 仓库..."
git init

echo ""
echo "📋 步骤 2/5: 添加文件..."
git add .

echo ""
echo "📋 步骤 3/5: 提交更改..."
git commit -m "Initial commit: KimiAgent+ product website v1.0"

echo ""
echo "📋 步骤 4/5: 关联远程仓库..."
git remote add origin "https://github.com/$USERNAME/product-manager-webpage.git"

echo ""
echo "📋 步骤 5/5: 推送到 GitHub..."
git branch -M main
git push -u origin main

echo ""
echo "✅ 代码已成功推送到 GitHub!"
echo ""
echo "🌐 下一步: 启用 GitHub Pages"
echo "   1. 访问: https://github.com/$USERNAME/product-manager-webpage/settings/pages"
echo "   2. Source 选择 'Deploy from a branch'"
echo "   3. Branch 选择 'main'，文件夹选择 '/(root)'"
echo "   4. 点击 Save"
echo ""
echo "⏳ 等待 1-2 分钟后，网站将在以下地址可用:"
echo "   https://$USERNAME.github.io/product-manager-webpage/"
echo ""
echo "🎉 部署完成！"
