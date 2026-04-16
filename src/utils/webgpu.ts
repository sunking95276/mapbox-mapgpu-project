/**
 * 检查 WebGPU 支持
 * @returns Promise<boolean> 是否支持 WebGPU
 */
export async function checkWebGPUSupport(): Promise<boolean> {
  try {
    if (!('gpu' in navigator)) {
      return false
    }
    
    const adapter = await (navigator as any).gpu.requestAdapter()
    return !!adapter
  } catch (error) {
    console.warn('WebGPU not supported:', error)
    return false
  }
}

/**
 * 获取设备性能等级
 * @returns 'high' | 'medium' | 'low'
 */
export function getDevicePerformanceLevel(): 'high' | 'medium' | 'low' {
  const memory = (performance as any).memory
  const cores = navigator.hardwareConcurrency || 4
  
  if (memory && memory.jsHeapSizeLimit) {
    const memoryGB = memory.jsHeapSizeLimit / (1024 * 1024 * 1024)
    
    if (memoryGB > 4 && cores >= 8) {
      return 'high'
    } else if (memoryGB > 2 && cores >= 4) {
      return 'medium'
    }
  }
  
  return 'low'
}

/**
 * 计算两点之间的距离（米）
 */
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371e3 // 地球半径（米）
  const φ1 = (lat1 * Math.PI) / 180
  const φ2 = (lat2 * Math.PI) / 180
  const Δφ = ((lat2 - lat1) * Math.PI) / 180
  const Δλ = ((lon2 - lon1) * Math.PI) / 180

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))

  return R * c
}

/**
 * 格式化文件大小
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

/**
 * 防抖函数
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null
  
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

/**
 * 节流函数
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

/**
 * 生成随机颜色
 */
export function getRandomColor(): string {
  const colors = [
    '#3B82F6', // blue-500
    '#10B981', // emerald-500
    '#8B5CF6', // violet-500
    '#EF4444', // red-500
    '#F59E0B', // amber-500
    '#EC4899', // pink-500
    '#14B8A6', // teal-500
    '#F97316', // orange-500
  ]
  
  return colors[Math.floor(Math.random() * colors.length)]
}

/**
 * 深拷贝对象
 */
export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj))
}

/**
 * 等待指定时间
 */
export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}