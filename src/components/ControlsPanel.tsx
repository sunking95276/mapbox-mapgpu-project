import React from 'react'
import { useMap } from '../contexts/MapContext'

const ControlsPanel: React.FC = () => {
  const { rendererType, setRendererType } = useMap()

  const handleRendererChange = (type: 'webgpu' | 'webgl') => {
    setRendererType(type)
    // 这里可以添加切换渲染器的逻辑
    console.log(`Switching to ${type} renderer`)
  }

  const handleAddLayer = () => {
    console.log('Adding new layer')
    // 添加图层的逻辑
  }

  const handleExportMap = () => {
    console.log('Exporting map')
    // 导出地图的逻辑
  }

  return (
    <div className="map-controls">
      <div className="space-y-4">
        <div>
          <h3 className="font-semibold mb-2">渲染引擎</h3>
          <div className="flex space-x-2">
            <button
              onClick={() => handleRendererChange('webgpu')}
              className={`px-3 py-2 rounded text-sm font-medium ${
                rendererType === 'webgpu'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
              }`}
            >
              WebGPU
            </button>
            <button
              onClick={() => handleRendererChange('webgl')}
              className={`px-3 py-2 rounded text-sm font-medium ${
                rendererType === 'webgl'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
              }`}
            >
              WebGL
            </button>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-2">地图操作</h3>
          <div className="space-y-2">
            <button
              onClick={handleAddLayer}
              className="w-full px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded text-sm font-medium"
            >
              添加图层
            </button>
            <button
              onClick={handleExportMap}
              className="w-full px-3 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded text-sm font-medium"
            >
              导出地图
            </button>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-2">视图设置</h3>
          <div className="space-y-2">
            <label className="flex items-center space-x-2">
              <input type="checkbox" className="rounded" defaultChecked />
              <span className="text-sm">显示标记</span>
            </label>
            <label className="flex items-center space-x-2">
              <input type="checkbox" className="rounded" defaultChecked />
              <span className="text-sm">显示地形</span>
            </label>
            <label className="flex items-center space-x-2">
              <input type="checkbox" className="rounded" />
              <span className="text-sm">夜间模式</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ControlsPanel