import { describe, it, expect, vi } from 'vitest'
import { checkWebGPUSupport, calculateDistance, formatFileSize } from '../../src/utils/webgpu'

describe('工具函数测试', () => {
  describe('checkWebGPUSupport', () => {
    it('应该返回 true 当 WebGPU 可用时', async () => {
      // 模拟 WebGPU 支持
      const mockAdapter = {}
      const mockRequestAdapter = vi.fn().mockResolvedValue(mockAdapter)
      Object.defineProperty(navigator, 'gpu', {
        value: { requestAdapter: mockRequestAdapter },
        writable: true,
      })

      const result = await checkWebGPUSupport()
      expect(result).toBe(true)
    })

    it('应该返回 false 当 WebGPU 不可用时', async () => {
      // 模拟 WebGPU 不支持
      Object.defineProperty(navigator, 'gpu', {
        value: undefined,
        writable: true,
      })

      const result = await checkWebGPUSupport()
      expect(result).toBe(false)
    })
  })

  describe('calculateDistance', () => {
    it('应该正确计算两点之间的距离', () => {
      // 北京到上海的大致距离
      const beijing = { lat: 39.9, lng: 116.4 }
      const shanghai = { lat: 31.2, lng: 121.5 }
      
      const distance = calculateDistance(beijing.lat, beijing.lng, shanghai.lat, shanghai.lng)
      
      // 北京到上海的实际距离约为 1068 公里
      expect(distance).toBeGreaterThan(1000000) // 大于 1000km
      expect(distance).toBeLessThan(1100000)    // 小于 1100km
    })

    it('相同点之间的距离应该为 0', () => {
      const distance = calculateDistance(39.9, 116.4, 39.9, 116.4)
      expect(distance).toBe(0)
    })
  })

  describe('formatFileSize', () => {
    it('应该正确格式化字节', () => {
      expect(formatFileSize(0)).toBe('0 Bytes')
      expect(formatFileSize(1024)).toBe('1 KB')
      expect(formatFileSize(1024 * 1024)).toBe('1 MB')
      expect(formatFileSize(1024 * 1024 * 1024)).toBe('1 GB')
    })

    it('应该保留两位小数', () => {
      expect(formatFileSize(1500)).toBe('1.46 KB')
      expect(formatFileSize(1500000)).toBe('1.43 MB')
    })
  })
})