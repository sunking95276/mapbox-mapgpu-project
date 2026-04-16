import React, { useEffect, useState } from 'react'
import { useMap } from '../contexts/MapContext'

const PerformanceMonitor: React.FC = () => {
  const { performanceMetrics, rendererType } = useMap()
  const [_fpsHistory, setFpsHistory] = useState<number[]>([])
  const [_memoryHistory, setMemoryHistory] = useState<number[]>([])

  useEffect(() => {
    // 模拟性能数据更新
    const interval = setInterval(() => {
      // 模拟 FPS 变化
      const newFps = Math.max(30, Math.min(60, performanceMetrics.fps + (Math.random() - 0.5) * 10))
      
      // 模拟内存使用变化
      const newMemory = Math.max(100, Math.min(512, performanceMetrics.memoryUsage + (Math.random() - 0.5) * 50))

      // 更新历史数据
      setFpsHistory(prev => [...prev.slice(-9), newFps])
      setMemoryHistory(prev => [...prev.slice(-9), newMemory])
    }, 1000)

    return () => clearInterval(interval)
  }, [performanceMetrics])

  const getPerformanceColor = (value: number, max: number) => {
    const percentage = (value / max) * 100
    if (percentage > 80) return 'text-red-500'
    if (percentage > 60) return 'text-yellow-500'
    return 'text-green-500'
  }

  const getPerformanceStatus = () => {
    if (performanceMetrics.fps < 30) return '性能较差'
    if (performanceMetrics.fps < 45) return '性能一般'
    return '性能优秀'
  }

  return (
    <div className="performance-monitor bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4">
      <h3 className="font-semibold mb-4 text-gray-800 dark:text-white">性能监控</h3>
      
      <div className="space-y-4">
        {/* 性能状态 */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400">状态</span>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${
              getPerformanceStatus() === '性能优秀' ? 'bg-green-500' :
              getPerformanceStatus() === '性能一般' ? 'bg-yellow-500' : 'bg-red-500'
            }`}></div>
            <span className="text-sm font-medium">{getPerformanceStatus()}</span>
          </div>
        </div>

        {/* FPS 监控 */}
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-sm text-gray-600 dark:text-gray-400">FPS</span>
            <span className={`text-sm font-medium ${getPerformanceColor(performanceMetrics.fps, 60)}`}>
              {performanceMetrics.fps.toFixed(1)}
            </span>
          </div>
          <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-blue-500 rounded-full transition-all duration-300"
              style={{ width: `${(performanceMetrics.fps / 60) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* 内存使用 */}
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-sm text-gray-600 dark:text-gray-400">内存使用</span>
            <span className={`text-sm font-medium ${getPerformanceColor(performanceMetrics.memoryUsage, 512)}`}>
              {performanceMetrics.memoryUsage.toFixed(1)} MB
            </span>
          </div>
          <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-green-500 rounded-full transition-all duration-300"
              style={{ width: `${(performanceMetrics.memoryUsage / 512) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* 渲染时间 */}
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-sm text-gray-600 dark:text-gray-400">渲染时间</span>
            <span className={`text-sm font-medium ${getPerformanceColor(performanceMetrics.renderTime, 16.67)}`}>
              {performanceMetrics.renderTime.toFixed(2)} ms
            </span>
          </div>
          <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-purple-500 rounded-full transition-all duration-300"
              style={{ width: `${(performanceMetrics.renderTime / 16.67) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* 渲染器信息 */}
        <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-400">渲染引擎</span>
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${
                rendererType === 'webgpu' ? 'bg-green-500' : 'bg-blue-500'
              }`}></div>
              <span className="text-sm font-medium">
                {rendererType === 'webgpu' ? 'WebGPU' : 'WebGL'}
              </span>
            </div>
          </div>
        </div>

        {/* 瓦片缓存 */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400">瓦片缓存</span>
          <span className="text-sm font-medium">
            {performanceMetrics.tileCacheSize} 个
          </span>
        </div>
      </div>

      {/* 性能建议 */}
      {performanceMetrics.fps < 45 && (
        <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded">
          <p className="text-sm text-yellow-800 dark:text-yellow-200">
            💡 性能建议：尝试降低地图质量或切换到 WebGL 渲染器
          </p>
        </div>
      )}
    </div>
  )
}

export default PerformanceMonitor