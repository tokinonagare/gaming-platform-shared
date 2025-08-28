// 系统级共享类型定义

// 分析统计类型
export interface AnalyticsEvent {
  event: string
  properties: Record<string, any>
  userId?: string
  sessionId: string
  timestamp: string
}

export interface UserAnalytics {
  userId: string
  sessionDuration: number
  pagesViewed: string[]
  gamesPlayed: string[]
  actions: AnalyticsEvent[]
}

// 应用配置类型
export interface AppConfig {
  apiBaseUrl: string
  wsUrl: string
  features: {
    chat: boolean
    voice: boolean
    streaming: boolean
    socialFeatures: boolean
  }
  limits: {
    maxFriends: number
    maxChatHistory: number
    maxFileSize: number
  }
}

// 实时数据类型
export interface ServerStatus {
  status: 'online' | 'maintenance' | 'offline'
  playerCount: number
  serverLoad: number
  latency: number
  message?: string
}

// 导出联合类型和工具类型
export type GameCategory = 'action' | 'adventure' | 'puzzle' | 'strategy' | 'simulation' | 'sports' | 'racing'
export type UserRole = 'player' | 'moderator' | 'admin' | 'developer'
export type NotificationType = 'info' | 'success' | 'warning' | 'error'

// 通用工具类型
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>
export type RequiredBy<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>