import React from 'react'
import ReactDOM from 'react-dom/client'

const App: React.FC = () => {
  return (
    <div style={{ 
      padding: '40px', 
      textAlign: 'center', 
      fontFamily: 'system-ui, -apple-system, sans-serif' 
    }}>
      <h1>📚 Gaming Platform Shared Library</h1>
      <p>这是共享工具库的独立服务，提供API客户端、类型定义和工具函数</p>
      
      <div style={{ 
        marginTop: '30px', 
        padding: '20px', 
        backgroundColor: '#f5f5f5', 
        borderRadius: '8px' 
      }}>
        <h2>暴露的模块</h2>
        <ul style={{ textAlign: 'left', display: 'inline-block' }}>
          <li><strong>./apiClient</strong> - 统一的API客户端</li>
          <li><strong>./apiTypes</strong> - API相关类型定义</li>
          <li><strong>./types</strong> - 系统级共享类型</li>
          <li><strong>./utils</strong> - 通用工具函数</li>
        </ul>
      </div>
      
      <div style={{ 
        marginTop: '20px', 
        padding: '15px', 
        backgroundColor: '#e8f4fd', 
        borderRadius: '8px',
        borderLeft: '4px solid #0066cc'
      }}>
        <h3 style={{ margin: '0 0 10px 0', color: '#0066cc' }}>📁 新架构说明</h3>
        <div style={{ fontSize: '14px', textAlign: 'left' }}>
          <p><strong>API文件夹</strong>: 网络通信相关 (HTTP/WebSocket)</p>
          <p><strong>Types文件夹</strong>: 系统级配置和工具类型</p>
          <p><strong>业务类型</strong>: 由各微应用独立管理</p>
        </div>
      </div>
      
      <div style={{ marginTop: '20px', fontSize: '14px', color: '#666' }}>
        Port: 3100 | Provider Only | v1.0.0
      </div>
    </div>
  )
}

const container = document.getElementById('root')
if (container) {
  const root = ReactDOM.createRoot(container)
  root.render(<App />)
}