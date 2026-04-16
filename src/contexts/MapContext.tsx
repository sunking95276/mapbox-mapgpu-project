import React, { createContext, useContext, useState, ReactNode } from 'react'
// import mapboxgl from 'mapbox-gl'  // 暂时注释，避免未使用警告

export type RendererType = 'webgpu' | 'webgl' | 'canvas'

interface MapContextType {
  map: mapboxgl.Map | null
  setMap: (map: mapboxgl.Map | null) => void
  rendererType: RendererType
  setRendererType: (type: RendererType) => void
  performanceMetrics: {
    fps: number
    memoryUsage: number
    tileCacheSize: number
    renderTime: number
  }
  updatePerformanceMetrics: (metrics: Partial<MapContextType['performanceMetrics']>) => void
}

const MapContext = createContext<MapContextType | undefined>(undefined)

interface MapProviderProps {
  children: ReactNode
}

export const MapProvider: React.FC<MapProviderProps> = ({ children }) => {
  const [map, setMap] = useState<mapboxgl.Map | null>(null)
  const [rendererType, setRendererType] = useState<RendererType>('webgl')
  const [performanceMetrics, setPerformanceMetrics] = useState({
    fps: 0,
    memoryUsage: 0,
    tileCacheSize: 0,
    renderTime: 0,
  })

  const updatePerformanceMetrics = (newMetrics: Partial<MapContextType['performanceMetrics']>) => {
    setPerformanceMetrics(prev => ({ ...prev, ...newMetrics }))
  }

  return (
    <MapContext.Provider
      value={{
        map,
        setMap,
        rendererType,
        setRendererType,
        performanceMetrics,
        updatePerformanceMetrics,
      }}
    >
      {children}
    </MapContext.Provider>
  )
}

export const useMap = () => {
  const context = useContext(MapContext)
  if (context === undefined) {
    throw new Error('useMap must be used within a MapProvider')
  }
  return context
}