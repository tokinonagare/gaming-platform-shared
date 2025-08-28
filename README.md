# 📚 Gaming Platform Shared Library

Gaming Platform共享库，提供统一的API客户端、类型定义和工具函数，通过Module Federation向其他微应用暴露。

## 🏗️ 架构设计

### 分层结构
```
src/
├── api/                    # 网络通信层
│   ├── apiClient.ts       # 统一API客户端实现
│   └── api-types.ts       # API、WebSocket等通信类型
├── types/                  # 系统类型层  
│   └── types.ts           # 配置、分析、工具等共享类型
├── utils.ts               # 工具函数
└── index.tsx              # 服务展示页面
```

### 设计原则
- **API层**: 处理所有网络通信相关的类型和逻辑 (HTTP/WebSocket)
- **Types层**: 管理系统级配置和通用工具类型
- **业务隔离**: 业务领域类型由各微应用独立管理，避免耦合

## 🔌 Module Federation 暴露模块

| 模块路径 | 描述 | 包含内容 |
|----------|------|----------|
| `./apiClient` | 统一API客户端 | BaseApiClient, 工厂函数, 预设客户端 |
| `./apiTypes` | API相关类型 | 分页、搜索、WebSocket、错误类型 |
| `./types` | 系统共享类型 | 配置、分析、工具类型 |
| `./utils` | 通用工具函数 | 工具函数库 |

## 🚀 使用方式

### 在微应用中使用

```typescript
// 导入API客户端
import { createApiClient } from 'sharedLib/apiClient'
import type { SearchParams, PaginatedResponse } from 'sharedLib/apiTypes'

// 创建服务专用客户端
const gameApi = createApiClient('game')

// 类型安全的API调用
const games = await gameApi.get<PaginatedResponse<Game>>('/games', {
  params: { category: 'action' } as SearchParams
})
```

### Module Federation 配置

```typescript
// 在消费应用的 rsbuild.config.ts 中
remotes: {
  sharedLib: 'http://localhost:3100/remoteEntry.js'
}
```

## 📦 核心功能

### 🔗 BaseApiClient
- **统一配置**: 所有微服务共享的API配置
- **自动拦截**: 请求/响应拦截器，添加认证、日志、性能监控
- **错误处理**: 统一的错误处理和类型化错误响应
- **健康检查**: 内置服务健康检查功能

### 📊 类型安全
- **API端点映射**: 类型安全的API调用约定
- **分页查询**: 标准化的分页和搜索类型
- **WebSocket**: 实时通信消息类型定义
- **工具类型**: 通用的TypeScript工具类型

### ⚡ 性能优化
- **共享依赖**: 通过Module Federation避免重复打包
- **懒加载**: 按需加载共享模块
- **缓存策略**: API客户端内置智能缓存

## 🔧 开发

### 本地开发
```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
# 访问: http://localhost:3100

# 构建
npm run build
```

### 环境配置

开发环境API服务映射：
- `home`: http://localhost:3001/api  
- `game`: http://localhost:3002/api
- `user`: http://localhost:3003/api
- `gateway`: http://localhost:8080/api

生产环境：`https://api.gaming-platform.com/{service}`

## 🎯 使用示例

### 创建专用API客户端
```typescript
import { createApiClient } from 'sharedLib/apiClient'

// 游戏服务专用客户端
const gameApi = createApiClient('game')

// 用户服务专用客户端  
const userApi = createApiClient('user')
```

### 类型化API调用
```typescript
import type { Game, SearchParams } from 'sharedLib/apiTypes'

// 搜索游戏
const searchGames = async (params: SearchParams) => {
  return await gameApi.get<Game[]>('/search', { params })
}
```

### WebSocket消息处理
```typescript
import type { WebSocketMessage } from 'sharedLib/apiTypes'

const handleMessage = (message: WebSocketMessage) => {
  switch (message.type) {
    case 'game_invite':
      // 处理游戏邀请
      break
    case 'achievement':
      // 处理成就通知
      break
  }
}
```

## 📈 架构优势

- **减少重复**: 避免每个微应用重复实现API客户端
- **类型统一**: 确保所有微应用使用一致的类型定义  
- **维护简单**: 集中管理API变更和类型更新
- **性能优化**: Module Federation共享依赖，减少bundle大小
- **开发效率**: 开箱即用的API客户端和类型支持

## 🔗 相关项目

- [Gaming Platform Main](https://github.com/tokinonagare/gaming-platform-repos) - 主项目仓库
- [Container App](https://github.com/tokinonagare/gaming-platform-container) - 微前端容器
- [Home App](https://github.com/tokinonagare/gaming-platform-home) - 首页微应用
- [Game App](https://github.com/tokinonagare/gaming-platform-game) - 游戏库微应用
- [User App](https://github.com/tokinonagare/gaming-platform-user) - 用户微应用

---

**📚 共享库 - 让微前端开发更高效！**