# 项目开发指南

## 开发环境设置

### 1. 克隆项目
```bash
git clone <repository-url>
cd mapbox-mapgpu-project
```

### 2. 安装依赖
```bash
npm install
```

### 3. 配置环境变量
复制 `.env.example` 到 `.env` 并配置：
```bash
cp .env.example .env
```

编辑 `.env` 文件，设置你的 Mapbox Token：
```env
VITE_MAPBOX_TOKEN=your_mapbox_token_here
```

### 4. 启动开发服务器
```bash
npm run dev
```

## 开发工作流

### Git 工作流
1. 从 `main` 分支创建特性分支：
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. 开发完成后提交代码：
   ```bash
   git add .
   git commit -m "feat: add your feature"
   ```

3. 推送到远程仓库：
   ```bash
   git push origin feature/your-feature-name
   ```

4. 创建 Pull Request

### 代码规范
- 使用 TypeScript 编写类型安全的代码
- 遵循 ESLint 规则
- 使用 Prettier 格式化代码
- 提交前运行 `npm run lint` 和 `npm run type-check`

## 项目结构说明

### 核心目录
```
src/
├── core/           # 核心地图引擎
│   ├── MapEngine.ts    # 地图引擎基类
│   ├── MapboxEngine.ts # Mapbox 实现
│   └── MapGPUEngine.ts # MapGPU 实现
├── layers/         # 地图图层
│   ├── BaseLayer.ts    # 图层基类
│   ├── VectorLayer.ts  # 矢量图层
│   └── TileLayer.ts    # 瓦片图层
├── services/       # 地图服务
│   ├── TileService.ts  # 瓦片服务
│   ├── GeocodingService.ts # 地理编码
│   └── CacheService.ts # 缓存服务
├── utils/          # 工具函数
├── types/          # TypeScript 类型定义
└── components/     # React 组件
```

### 组件开发指南

#### 创建新组件
1. 在 `src/components/` 下创建组件文件
2. 使用 TypeScript 和 React Hooks
3. 添加 PropTypes 或 TypeScript 接口
4. 编写单元测试

#### 组件示例
```tsx
import React from 'react'

interface MyComponentProps {
  title: string
  onClick: () => void
}

const MyComponent: React.FC<MyComponentProps> = ({ title, onClick }) => {
  return (
    <div>
      <h2>{title}</h2>
      <button onClick={onClick}>Click me</button>
    </div>
  )
}

export default MyComponent
```

## 测试指南

### 单元测试
```bash
# 运行所有测试
npm test

# 运行特定测试文件
npm test tests/unit/utils.test.ts

# 查看测试覆盖率
npm run test:coverage
```

### E2E 测试
```bash
# 运行 E2E 测试
npm run e2e

# 打开 Playwright UI
npm run e2e:ui
```

### 测试编写规范
1. 每个组件都应该有对应的测试文件
2. 测试文件名应该为 `ComponentName.test.tsx`
3. 使用 `describe` 和 `it` 组织测试
4. 测试应该覆盖主要功能和边界情况

## 性能优化

### 渲染优化
1. 使用 React.memo 避免不必要的重渲染
2. 使用 useMemo 和 useCallback 缓存计算结果
3. 实现虚拟滚动和分页加载

### 地图优化
1. 瓦片预加载和缓存
2. 视口外瓦片卸载
3. 渐进式加载和 LOD

### 内存管理
1. 及时清理事件监听器
2. 释放不再使用的资源
3. 监控内存使用情况

## 部署指南

### 构建生产版本
```bash
npm run build
```

### 部署到 GitHub Pages
1. 安装 gh-pages：
   ```bash
   npm install --save-dev gh-pages
   ```

2. 在 package.json 中添加：
   ```json
   "scripts": {
     "deploy": "gh-pages -d dist"
   }
   ```

3. 部署：
   ```bash
   npm run deploy
   ```

### Docker 部署
```dockerfile
FROM node:18-alpine as builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## 故障排除

### 常见问题

#### 1. Mapbox Token 错误
**症状**：地图无法加载，控制台显示 token 错误
**解决**：检查 `.env` 文件中的 `VITE_MAPBOX_TOKEN` 是否正确设置

#### 2. WebGPU 不支持
**症状**：WebGPU 渲染器无法初始化
**解决**：检查浏览器是否支持 WebGPU，或切换到 WebGL 渲染器

#### 3. 内存泄漏
**症状**：页面越来越卡，内存使用持续增长
**解决**：
- 检查事件监听器是否及时清理
- 使用 Chrome DevTools Memory 面板分析
- 实现资源释放逻辑

#### 4. 瓦片加载慢
**症状**：地图瓦片加载缓慢
**解决**：
- 检查网络连接
- 优化瓦片缓存策略
- 使用 CDN 加速

### 调试工具
1. **Chrome DevTools**：性能分析、内存监控
2. **React DevTools**：组件树、性能分析
3. **Mapbox GL JS Debug**：添加 `?debug=true` 到地图 URL

## 贡献指南

### 代码审查标准
1. 代码符合项目规范
2. 有适当的测试覆盖
3. 文档更新完整
4. 性能影响评估

### 提交信息规范
使用 Conventional Commits 规范：
- `feat:` 新功能
- `fix:` bug 修复
- `docs:` 文档更新
- `style:` 代码格式
- `refactor:` 代码重构
- `test:` 测试相关
- `chore:` 构建过程或辅助工具

示例：
```
feat: add 3D terrain support
fix: resolve memory leak in tile cache
docs: update API documentation
```

## 相关资源

### 官方文档
- [Mapbox GL JS](https://docs.mapbox.com/mapbox-gl-js/api/)
- [OpenStreetMap](https://wiki.openstreetmap.org/)
- [WebGPU](https://gpuweb.github.io/gpuweb/)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)

### 工具和库
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vitest](https://vitest.dev/)
- [Playwright](https://playwright.dev/)

### 学习资源
- [Mapbox 教程](https://docs.mapbox.com/help/tutorials/)
- [WebGPU 示例](https://webgpu.github.io/webgpu-samples/)
- [React 最佳实践](https://reactpatterns.com/)