import { defineConfig } from '@rsbuild/core'
import { pluginReact } from '@rsbuild/plugin-react'
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin'

export default defineConfig({
  plugins: [
    pluginReact(),
    pluginModuleFederation({
      name: 'sharedLib',
      filename: 'remoteEntry.js',
      
      // 暴露共享工具和类型
      exposes: {
        './apiClient': './src/api/apiClient.ts',
        './apiTypes': './src/api/api-types.ts',
        './types': './src/types/types.ts',
        './utils': './src/utils.ts'
      },

      // 共享依赖
      shared: {
        'react': { singleton: true, eager: false },
        'react-dom': { singleton: true, eager: false },
        'axios': { singleton: true, eager: false }
      },

      dts: false
    })
  ],

  source: { entry: { index: './src/index.tsx' } },
  dev: { port: 3100, host: '0.0.0.0' },
  html: { template: './src/index.html', title: '📚 Shared Library' },
  output: { distPath: { root: 'dist' } }
})