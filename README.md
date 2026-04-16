# Mapbox + MapGPU 高性能地图项目

基于 Mapbox GL JS、OpenStreetMap 和 MapGPU 的高性能地图可视化架构。

## 🎯 项目目标

构建一个高性能、可扩展的现代地图应用，结合：
- **Mapbox GL JS**：矢量地图渲染和交互
- **OpenStreetMap**：开源地理数据源  
- **MapGPU**：WebGPU 加速的地图渲染引擎

## 🏗️ 架构设计

### 技术栈
- **前端框架**：React 18 + TypeScript
- **地图引擎**：Mapbox GL JS + MapGPU
- **构建工具**：Vite
- **样式方案**：Tailwind CSS
- **状态管理**：Zustand
- **测试框架**：Vitest + Playwright

### 核心特性
1. **混合渲染引擎**：MapGPU (WebGPU) + Mapbox GL JS (WebGL) 智能切换
2. **高性能瓦片加载**：多级缓存 + 预加载策略
3. **3D 地形支持**：基于 MapGPU 的实时地形渲染
4. **模块化架构**：插件系统支持功能扩展
5. **渐进式增强**：优雅降级支持不同设备能力

## 📁 项目结构

```
mapbox-mapgpu-project/
├── src/
│   ├── core/           # 核心地图引擎
│   ├── layers/         # 地图图层组件
│   ├── services/       # 地图服务（瓦片、地理编码等）
│   ├── utils/          # 工具函数
│   ├── types/          # TypeScript 类型定义
│   └── App.tsx         # 主应用组件
├── public/             # 静态资源
├── tests/              # 测试文件
├── docs/               # 项目文档
└── config/             # 配置文件
```

## 🚀 快速开始

### 环境要求
- Node.js 20+ (MapGPU 需要 WebGPU 支持)
- npm 或 yarn
- **WebGPU 支持**：Chrome 113+ / Edge 113+ / Firefox Nightly 支持 WebGPU

### MapGPU 集成说明
本项目使用 **mgurbuz-tr/mapgpu** (https://github.com/mgurbuz-tr/mapgpu) 作为 WebGPU 地图渲染引擎。

**MapGPU 包结构：**
- `@mapgpu/core` - 核心类型和 MapView 引擎
- `@mapgpu/render-webgpu` - WebGPU 渲染引擎
- `@mapgpu/layers` - 地理图层（GeoJSON, 瓦片, WMS等）
- `@mapgpu/react` - React 组件绑定
- `@mapgpu/terrain` - 地形和高程支持
- `@mapgpu/tools` - 绘图和测量工具

**集成策略：**
1. **混合渲染**：Mapbox GL JS 用于基础地图，MapGPU 用于高性能图层
2. **渐进式增强**：检测 WebGPU 支持，自动降级到 WebGL
3. **模块化加载**：按需加载 MapGPU 组件，减少初始包大小
- Git

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

### 运行测试
```bash
npm test
```

## 🔧 配置说明

### 环境变量
复制 `.env.example` 到 `.env` 并配置：

```env
VITE_MAPBOX_TOKEN=your_mapbox_token_here
VITE_OSM_TILE_URL=https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png
VITE_API_BASE_URL=http://localhost:3000/api
```

### Mapbox Token
项目需要 Mapbox Access Token，请到 [Mapbox 官网](https://account.mapbox.com/) 获取。

## 📈 性能指标

- 目标 FPS：60
- 首屏加载时间：< 3s
- 瓦片缓存命中率：> 80%
- 内存使用：< 512MB

## 🤝 贡献指南

1. Fork 项目
2. 创建特性分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m 'Add amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 创建 Pull Request

## 📄 许可证

MIT License

## 📞 联系方式

项目维护者：[@liruirui](https://github.com/liruirui)

---

**注意**：本项目处于开发阶段，API 可能会有变动。