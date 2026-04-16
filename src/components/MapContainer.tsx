import React, { useEffect, useRef, useState } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import { useMap } from '../contexts/MapContext'
import { checkWebGPUSupport } from '../utils/webgpu'

interface MapContainerProps {
  className?: string
}

const MapContainer: React.FC<MapContainerProps> = ({ className = '' }) => {
  const mapContainer = useRef<HTMLDivElement>(null)
  const mapInstance = useRef<mapboxgl.Map | null>(null)
  const { setMap, setRendererType } = useMap()
  const [isWebGPUSupported, setIsWebGPUSupported] = useState(false)

  useEffect(() => {
    // 检查 WebGPU 支持
    const checkGPU = async () => {
      const supported = await checkWebGPUSupport()
      setIsWebGPUSupported(supported)
      setRendererType(supported ? 'webgpu' : 'webgl')
    }
    
    checkGPU()
  }, [setRendererType])

  useEffect(() => {
    if (!mapContainer.current) return

    const mapboxToken = import.meta.env.VITE_MAPBOX_TOKEN
    if (!mapboxToken) {
      console.error('Mapbox token is missing. Please set VITE_MAPBOX_TOKEN in .env file.')
      return
    }

    mapboxgl.accessToken = mapboxToken

    // 初始化地图
    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: import.meta.env.VITE_MAP_STYLE || 'mapbox://styles/mapbox/streets-v12',
      center: [
        parseFloat(import.meta.env.VITE_DEFAULT_LNG || '116.4'),
        parseFloat(import.meta.env.VITE_DEFAULT_LAT || '39.9')
      ],
      zoom: parseFloat(import.meta.env.VITE_DEFAULT_ZOOM || '12'),
      attributionControl: true,
      preserveDrawingBuffer: true, // 用于截图
    })

    mapInstance.current = map
    setMap(map)

    // 添加导航控件
    map.addControl(new mapboxgl.NavigationControl(), 'top-right')
    
    // 添加比例尺
    map.addControl(new mapboxgl.ScaleControl({
      maxWidth: 100,
      unit: 'metric'
    }), 'bottom-left')

    // 地图加载完成
    map.on('load', () => {
      console.log('Map loaded successfully')
      
      // 添加 OSM 图层作为备用
      if (isWebGPUSupported) {
        // 如果支持 WebGPU，可以在这里初始化 MapGPU
        console.log('WebGPU supported, MapGPU can be initialized')
      }
    })

    // 清理函数
    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove()
        mapInstance.current = null
      }
    }
  }, [setMap, isWebGPUSupported])

  return (
    <div className={`map-container ${className}`}>
      <div ref={mapContainer} className="w-full h-full" />
      
      {/* 渲染器状态指示器 */}
      <div className="absolute top-4 left-4 z-10 bg-white dark:bg-gray-800 rounded-lg shadow-lg px-3 py-2">
        <div className="flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full ${isWebGPUSupported ? 'bg-green-500' : 'bg-blue-500'}`}></div>
          <span className="text-sm font-medium">
            {isWebGPUSupported ? 'WebGPU 加速' : 'WebGL 渲染'}
          </span>
        </div>
      </div>
    </div>
  )
}

export default MapContainer