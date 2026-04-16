// 地图相关类型
export interface MapPosition {
  lng: number
  lat: number
  zoom: number
}

export interface MapBounds {
  north: number
  south: number
  east: number
  west: number
}

export interface TileInfo {
  x: number
  y: number
  z: number
  url: string
  loaded: boolean
  timestamp: number
}

// 图层类型
export interface LayerConfig {
  id: string
  name: string
  type: 'vector' | 'raster' | 'heatmap' | '3d'
  visible: boolean
  opacity: number
  source: string
  minZoom?: number
  maxZoom?: number
}

// 性能指标类型
export interface PerformanceMetrics {
  fps: number
  memoryUsage: number
  tileCacheSize: number
  renderTime: number
  loadTime: number
  interactionLatency: number
}

// 渲染器配置
export interface RendererConfig {
  type: 'webgpu' | 'webgl' | 'canvas'
  maxTextureSize: number
  antialias: boolean
  preserveDrawingBuffer: boolean
}

// 缓存配置
export interface CacheConfig {
  maxSize: number
  strategy: 'lru' | 'fifo' | 'lfu'
  persist: boolean
  ttl: number // 生存时间（毫秒）
}

// 地图事件
export type MapEventType = 
  | 'load'
  | 'click'
  | 'move'
  | 'zoom'
  | 'render'
  | 'error'

export interface MapEvent {
  type: MapEventType
  data: any
  timestamp: number
}

// 插件系统
export interface PluginConfig {
  id: string
  name: string
  version: string
  enabled: boolean
  dependencies?: string[]
}

// API 响应类型
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  timestamp: number
}

// 地理编码结果
export interface GeocodingResult {
  address: string
  lng: number
  lat: number
  confidence: number
  bbox?: MapBounds
}

// 路径规划结果
export interface RouteResult {
  distance: number // 米
  duration: number // 秒
  geometry: number[][] // [lng, lat] 坐标数组
  steps: RouteStep[]
}

export interface RouteStep {
  instruction: string
  distance: number
  duration: number
  geometry: number[][]
}