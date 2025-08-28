// API响应分页类型
export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrevious: boolean
  }
}

// API过滤和排序参数
export interface FilterParams {
  category?: string
  tags?: string[]
  minRating?: number
  maxPrice?: number
  isNew?: boolean
  isFeatured?: boolean
}

export interface SortParams {
  sortBy: 'rating' | 'downloads' | 'price' | 'releaseDate' | 'title'
  sortOrder: 'asc' | 'desc'
}

export interface PaginationParams {
  page?: number
  limit?: number
}

// 搜索相关类型
export interface SearchParams extends FilterParams, SortParams, PaginationParams {
  query?: string
}

export interface SearchResult<T> extends PaginatedResponse<T> {
  query: string
  suggestions: string[]
  filters: {
    categories: Array<{ name: string; count: number }>
    tags: Array<{ name: string; count: number }>
    priceRanges: Array<{ min: number; max: number; count: number }>
  }
}

// 错误类型
export interface ValidationError {
  field: string
  message: string
  code: string
}

export interface ApiErrorResponse {
  error: {
    code: string
    message: string
    details?: ValidationError[]
    timestamp: string
  }
}

// WebSocket消息类型
export interface WebSocketMessage {
  type: 'user_status' | 'game_invite' | 'achievement' | 'chat' | 'system'
  data: any
  timestamp: string
}

// API端点类型映射 (用于类型安全的API调用)
export interface ApiEndpoints {
  // 用户相关
  'GET /user/profile': { response: any }
  'PUT /user/profile': { body: any; response: any }
  'GET /user/preferences': { response: any }
  'PUT /user/preferences': { body: any; response: any }
  
  // 游戏相关
  'GET /games': { query?: SearchParams; response: SearchResult<any> }
  'GET /games/:id': { response: any }
  'GET /games/featured': { response: any[] }
  'GET /games/stats': { response: any }
  
  // 用户游戏进度
  'GET /user/games': { response: any[] }
  'GET /user/games/:gameId': { response: any }
  'PUT /user/games/:gameId': { body: any; response: any }
  
  // 社交功能
  'GET /user/friends': { response: any[] }
  'POST /user/friends': { body: { userId: string }; response: { success: boolean } }
  'DELETE /user/friends/:userId': { response: { success: boolean } }
  
  // 成就系统
  'GET /user/achievements': { response: any[] }
  'GET /achievements/:gameId': { response: any[] }
  
  // 排行榜
  'GET /leaderboard/:gameId': { query?: { period: string }; response: any }
  
  // 通知
  'GET /notifications': { response: any[] }
  'PUT /notifications/:id/read': { response: { success: boolean } }
  
  // 系统状态
  'GET /status': { response: any }
  'GET /health': { response: { status: 'ok' | 'error'; timestamp: number } }
}