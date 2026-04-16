#!/bin/bash
# 项目部署脚本

echo "🚀 Mapbox + MapGPU 项目部署脚本"
echo "=================================="

# 检查是否在项目目录
if [ ! -f "package.json" ]; then
    echo "❌ 错误：请在项目根目录运行此脚本"
    exit 1
fi

# 1. 安装依赖
echo ""
echo "1. 安装依赖..."
npm install --silent

# 2. 类型检查
echo ""
echo "2. 类型检查..."
npx tsc --noEmit

# 3. 代码检查
echo ""
echo "3. 代码检查..."
npx eslint . --ext ts,tsx --quiet

# 4. 运行测试
echo ""
echo "4. 运行测试..."
npm test -- --run --silent

# 5. 构建项目
echo ""
echo "5. 构建项目..."
npm run build

# 6. 创建 GitHub 仓库
echo ""
echo "6. 配置 GitHub 仓库..."
echo "请按照以下步骤操作："
echo ""
echo "  1. 访问 https://github.com/new"
echo "  2. 创建新仓库，名称: mapbox-mapgpu-project"
echo "  3. 不要初始化 README、.gitignore 或 license"
echo "  4. 复制仓库 URL"
echo ""
echo "然后运行以下命令："
echo ""
echo "  git remote add origin <你的仓库URL>"
echo "  git branch -M main"
echo "  git push -u origin main"
echo ""
echo "=================================="
echo "✅ 项目已准备就绪，可以推送到 GitHub！"
echo ""
echo "📋 下一步："
echo "  1. 获取 Mapbox Token: https://account.mapbox.com/"
echo "  2. 复制 .env.example 到 .env"
echo "  3. 在 .env 中设置 VITE_MAPBOX_TOKEN"
echo "  4. 运行 npm run dev 启动开发服务器"