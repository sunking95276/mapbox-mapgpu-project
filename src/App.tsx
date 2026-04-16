import { useState, useEffect } from 'react'
import MapContainer from './components/MapContainer'
import ControlsPanel from './components/ControlsPanel'
import PerformanceMonitor from './components/PerformanceMonitor'
import { MapProvider } from './contexts/MapContext'
import './App.css'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // 模拟加载
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">加载地图引擎...</p>
        </div>
      </div>
    )
  }

  return (
    <MapProvider>
      <div className="app-container">
        <header className="app-header">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
            Mapbox + MapGPU 高性能地图
          </h1>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              混合渲染引擎 | WebGPU 加速
            </span>
          </div>
        </header>

        <main className="app-main">
          <div className="map-section">
            <MapContainer />
            <ControlsPanel />
          </div>
          
          <aside className="sidebar">
            <PerformanceMonitor />
            <div className="info-panel">
              <h3 className="font-semibold mb-2">地图信息</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                基于 Mapbox GL JS 和 MapGPU 的高性能地图可视化
              </p>
            </div>
          </aside>
        </main>

        <footer className="app-footer">
          <p className="text-sm text-gray-500">
            © 2024 Mapbox + MapGPU Project | 数据来源: OpenStreetMap
          </p>
        </footer>
      </div>
    </MapProvider>
  )
}

export default App