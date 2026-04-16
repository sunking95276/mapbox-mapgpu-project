#!/bin/bash
# 手动部署脚本 - 当网络恢复时运行

echo "🚀 Mapbox-MapGPU 项目部署脚本"
echo "================================"

# 1. 检查 Git 状态
echo "1. 检查 Git 状态..."
git status

# 2. 添加所有更改
echo -e "\n2. 添加更改到 Git..."
git add .

# 3. 提交更改
echo -e "\n3. 提交更改..."
git commit -m "chore: update project configuration" || echo "没有更改需要提交"

# 4. 推送到 GitHub
echo -e "\n4. 推送到 GitHub..."
echo "如果 SSH 连接失败，请检查网络连接"
echo "运行: ssh -T git@github.com 测试连接"
git push origin main

# 5. 安装依赖（如果网络正常）
echo -e "\n5. 安装依赖..."
echo "如果网络正常，运行以下命令："
echo "npm install --legacy-peer-deps --no-audit"
echo "或使用国内镜像："
echo "npm install --registry=https://registry.npmmirror.com --legacy-peer-deps --no-audit"

# 6. 项目启动
echo -e "\n6. 启动项目..."
echo "安装依赖后，运行："
echo "npm run dev  # 启动开发服务器"
echo "npm run test # 运行测试"
echo "npm run lint # 代码检查"

# 7. 环境配置
echo -e "\n7. 环境配置："
echo "1. 复制 .env.example 为 .env"
echo "2. 在 .env 中添加 Mapbox 访问令牌："
echo "   VITE_MAPBOX_TOKEN=你的_mapbox_token"
echo "3. 获取 Mapbox 令牌：https://account.mapbox.com/access-tokens/"

echo -e "\n✅ 脚本完成！"