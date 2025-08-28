import axios, { AxiosInstance, AxiosRequestConfig } from 'axios'

// API客户端配置接口
export interface ApiClientConfig {
  baseURL: string
  timeout?: number
  service: string
}

// API响应通用结构
export interface ApiResponse<T = any> {
  success: boolean
  data: T
  message?: string
  timestamp: number
}

// 错误响应结构
export interface ApiError {
  code: string
  message: string
  details?: any
}

// 基础API客户端类
export class BaseApiClient {
  private client: AxiosInstance
  private serviceName: string
  
  constructor(config: ApiClientConfig) {
    this.serviceName = config.service
    this.client = axios.create({
      baseURL: config.baseURL,
      timeout: config.timeout || 10000,
      headers: {
        'Content-Type': 'application/json',
        'X-Service': config.service,
        'X-Client': 'gaming-platform-web'
      }
    })
    
    this.setupInterceptors()
  }
  
  private setupInterceptors() {
    // 请求拦截器 - 添加时间戳和认证
    this.client.interceptors.request.use(
      (config) => {
        const startTime = Date.now()
        config.metadata = { startTime, service: this.serviceName }
        
        // 添加认证token (如果存在)
        const token = this.getAuthToken()
        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }
        
        console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`)
        return config
      },
      (error) => {
        console.error(`❌ Request Error:`, error)
        return Promise.reject(error)
      }
    )
    
    // 响应拦截器 - 性能监控和错误处理
    this.client.interceptors.response.use(
      (response) => {
        const endTime = Date.now()
        const duration = endTime - response.config.metadata?.startTime
        const service = response.config.metadata?.service
        
        console.log(`✅ API Response: ${response.config.url} [${service}] - ${duration}ms`)
        
        // 发送性能指标到监控系统
        if (window.performance && window.performance.mark) {
          window.performance.mark(`api-${service}-${response.config.url}-end`)
        }
        
        return response
      },
      (error) => {
        const service = error.config?.metadata?.service
        console.error(`❌ API Error [${service}]:`, {
          url: error.config?.url,
          status: error.response?.status,
          message: error.response?.data?.message || error.message
        })
        
        // 统一错误处理
        return Promise.reject(this.handleApiError(error))
      }
    )
  }
  
  // 获取认证token
  private getAuthToken(): string | null {
    // 从localStorage或其他存储获取token
    return localStorage.getItem('auth_token')
  }
  
  // 统一错误处理
  private handleApiError(error: any): ApiError {
    if (error.response) {
      // 服务器响应错误
      return {
        code: error.response.status.toString(),
        message: error.response.data?.message || `HTTP ${error.response.status}`,
        details: error.response.data
      }
    } else if (error.request) {
      // 网络错误
      return {
        code: 'NETWORK_ERROR',
        message: '网络连接失败，请检查网络状态',
        details: error.request
      }
    } else {
      // 其他错误
      return {
        code: 'UNKNOWN_ERROR',
        message: error.message || '未知错误',
        details: error
      }
    }
  }
  
  // GET请求
  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.client.get(url, config)
      return this.extractData<T>(response.data)
    } catch (error) {
      throw error
    }
  }
  
  // POST请求
  async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.client.post(url, data, config)
      return this.extractData<T>(response.data)
    } catch (error) {
      throw error
    }
  }
  
  // PUT请求
  async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.client.put(url, data, config)
      return this.extractData<T>(response.data)
    } catch (error) {
      throw error
    }
  }
  
  // DELETE请求
  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.client.delete(url, config)
      return this.extractData<T>(response.data)
    } catch (error) {
      throw error
    }
  }
  
  // 提取响应数据
  private extractData<T>(responseData: any): T {
    // 如果是标准API响应格式，提取data字段
    if (responseData && typeof responseData === 'object' && 'data' in responseData) {
      return responseData.data
    }
    // 否则直接返回响应数据
    return responseData
  }
  
  // 设置认证token
  setAuthToken(token: string) {
    localStorage.setItem('auth_token', token)
  }
  
  // 清除认证token
  clearAuthToken() {
    localStorage.removeItem('auth_token')
  }
  
  // 健康检查
  async healthCheck(): Promise<boolean> {
    try {
      await this.get('/health')
      return true
    } catch (error) {
      return false
    }
  }
}

// API配置管理
export const getApiConfig = (service: string): ApiClientConfig => {
  const isDev = process.env.NODE_ENV === 'development'
  
  // 开发环境配置
  if (isDev) {
    const serviceMap: Record<string, string> = {
      'home': 'http://localhost:3001/api',
      'game': 'http://localhost:3002/api', 
      'user': 'http://localhost:3003/api',
      'gateway': 'http://localhost:8080/api'
    }
    
    return {
      baseURL: serviceMap[service] || serviceMap.gateway,
      service,
      timeout: 15000
    }
  }
  
  // 生产环境配置
  return {
    baseURL: `https://api.gaming-platform.com/${service}`,
    service,
    timeout: 10000
  }
}

// API客户端工厂函数
export const createApiClient = (service: string): BaseApiClient => {
  const config = getApiConfig(service)
  return new BaseApiClient(config)
}

// 预设的服务客户端
export const gatewayApi = createApiClient('gateway')
export const homeApi = createApiClient('home')  
export const gameApi = createApiClient('game')
export const userApi = createApiClient('user')

// 导出类型以供TypeScript使用
export type { ApiClientConfig, ApiResponse, ApiError }