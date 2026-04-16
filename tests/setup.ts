import '@testing-library/jest-dom'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// 清理测试环境
afterEach(() => {
  cleanup()
})

// 模拟环境变量
process.env.VITE_MAPBOX_TOKEN = 'test_token'
process.env.VITE_OSM_TILE_URL = 'https://test.tile.openstreetmap.org/{z}/{x}/{y}.png'

// 模拟 WebGPU
Object.defineProperty(navigator, 'gpu', {
  value: {
    requestAdapter: () => Promise.resolve({}),
  },
  writable: true,
})

// 模拟 performance.memory
Object.defineProperty(performance, 'memory', {
  value: {
    jsHeapSizeLimit: 4294967296,
    totalJSHeapSize: 1000000000,
    usedJSHeapSize: 500000000,
  },
  writable: true,
})

// 模拟硬件并发
Object.defineProperty(navigator, 'hardwareConcurrency', {
  value: 8,
  writable: true,
})