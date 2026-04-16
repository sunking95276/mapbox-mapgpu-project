import { useState, useEffect, useRef } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import './App.css'

// 设置 Mapbox token（需要在 .env 文件中配置）
mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN || ''

function App() {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<mapboxgl.Map | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [mapStyle, setMapStyle] = useState('mapbox://styles/mapbox/streets-v12')
  const [zoom, setZoom] = useState(9)
  const [center, setCenter] = useState<[number, number]>([116.4074, 39.9042]) // 北京

  // 初始化地图
  useEffect(() => {
    if (!mapContainer.current || map.current) return

    if (!mapboxgl.accessToken) {
      console.warn('Mapbox token 未设置，请创建 .env 文件并添加 VITE_MAPBOX_TOKEN')
      setIsLoading(false)
      return
    }

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: mapStyle,
      center: center,
      zoom: zoom,
      attributionControl: false
    })

    // 添加导航控件
    map.current.addControl(new mapboxgl.NavigationControl(), 'top-right')
    
    // 添加比例尺
    map.current.addControl(new mapboxgl.ScaleControl({
      maxWidth: 100,
      unit: 'metric'
    }), 'bottom-left')

    // 添加全屏控件
    map.current.addControl(new mapboxgl.FullscreenControl(), 'top-right')

    map.current.on('load', () => {
      setIsLoading(false)
      console.log('Mapbox 地图加载完成')
    })

    map.current.on('move', () => {
      if (map.current) {
        setCenter([map.current.getCenter().lng, map.current.getCenter().lat])
        setZoom(map.current.getZoom())
      }
    })

    return () => {
      if (map.current) {
        map.current.remove()
        map.current = null
      }
    }
  }, [])

  // 切换地图样式
  const changeMapStyle = (style: string) => {
    if (map.current) {
      map.current.setStyle(style)
      setMapStyle(style)
    }
  }

  // 添加标记点
  const addMarker = () => {
    if (!map.current) return
    
    new mapboxgl.Marker()
      .setLngLat(center)
      .setPopup(new mapboxgl.Popup().setHTML('<h3>当前位置</h3><p>这是地图中心点</p>'))
      .addTo(map.current)
  }

  if (isLoading && mapboxgl.accessToken) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">加载地图中...</p>
        </div>
      </div>
    )
  }

  if (!mapboxgl.accessToken) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="text-center p-8 bg-white rounded-lg shadow-lg max-w-md">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Mapbox 地图项目</h1>
          <p className="text-gray-600 mb-4">
            需要配置 Mapbox token 才能使用地图功能。
          </p>
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4 text-left">
            <p className="text-sm">
              1. 前往 <a href="https://account.mapbox.com/" className="text-blue-600 hover:underline" target="_blank">Mapbox 官网</a> 获取 token<br/>
              2. 创建 <code className="bg-gray-100 px-1 rounded">.env</code> 文件<br/>
              3. 添加 <code className="bg-gray-100 px-1 rounded">VITE_MAPBOX_TOKEN=你的token</code>
            </p>
          </div>
          <button 
            onClick={() => setIsLoading(false)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            继续查看界面
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 头部 */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Mapbox 地图演示</h1>
              <p className="text-gray-600 text-sm">基础 Mapbox 功能展示</p>
            </div>
            <div className="text-sm text-gray-500">
              坐标: {center[0].toFixed(4)}, {center[1].toFixed(4)} | 缩放: {zoom.toFixed(2)}
            </div>
          </div>
        </div>
      </header>

      {/* 主内容 */}
      <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* 地图区域 */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div 
                ref={mapContainer} 
                className="w-full h-[600px]"
              />
            </div>
          </div>

          {/* 控制面板 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">地图控制</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">地图样式</h3>
                  <div className="space-y-2">
                    {[
                      { id: 'streets', name: '街道', value: 'mapbox://styles/mapbox/streets-v12' },
                      { id: 'satellite', name: '卫星', value: 'mapbox://styles/mapbox/satellite-streets-v12' },
                      { id: 'light', name: '浅色', value: 'mapbox://styles/mapbox/light-v11' },
                      { id: 'dark', name: '深色', value: 'mapbox://styles/mapbox/dark-v11' }
                    ].map(style => (
                      <button
                        key={style.id}
                        onClick={() => changeMapStyle(style.value)}
                        className={`w-full text-left px-3 py-2 rounded text-sm ${mapStyle === style.value ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                      >
                        {style.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">操作</h3>
                  <div className="space-y-2">
                    <button
                      onClick={addMarker}
                      className="w-full bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700"
                    >
                      添加标记点
                    </button>
                    <button
                      onClick={() => map.current?.flyTo({ center: [116.4074, 39.9042], zoom: 9 })}
                      className="w-full bg-gray-100 text-gray-700 px-3 py-2 rounded text-sm hover:bg-gray-200"
                    >
                      回到北京
                    </button>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <h3 className="text-sm font-medium text-gray-700 mb-2">地图信息</h3>
                  <div className="text-sm text-gray-600 space-y-1">
                    <p>• 基于 Mapbox GL JS v3</p>
                    <p>• 支持多种地图样式</p>
                    <p>• 交互式标记点</p>
                    <p>• 平滑动画过渡</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* 页脚 */}
      <footer className="bg-white border-t mt-8">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500">
            © 2024 Mapbox 演示项目 | 数据来源: Mapbox, OpenStreetMap
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App