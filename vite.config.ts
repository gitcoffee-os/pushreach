/**
 * Copyright (c) 2025-2099 GitCoffee All Rights Reserved.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'path';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());

  return {
    base: env.VITE_BASE_URL || '/push/',
    plugins: [vue()],
    resolve: {
      conditions: ['development'],
      alias: {
        '@': '/src',
        // 显式指向应用内安装的组件库，保证 workspace 包源码（如 crudbot）中的裸导入也能解析
        'naive-ui': resolve(__dirname, 'node_modules/naive-ui')
      }
    },
    server: {
      host: '0.0.0.0',
      port: Number(env.VITE_PORT) || 5320,
      proxy: {
        '/push/exmay': {
          target: env.VITE_PROXY_TARGET || 'http://localhost:8872',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/push/, '')
        }
      }
    },
    build: {
      target: 'es2022',
      chunkSizeWarningLimit: 2000,
      rollupOptions: {
        external: ['vue-i18n', 'echarts', 'dayjs', '@gitcoffee-os/passport-ui', '@gitcoffee-os/passport-utils'],
        output: {
          manualChunks(id) {
            if (id.includes('echarts')) return 'echarts';
            if (id.includes('ant-design-vue') || id.includes('@ant-design')) return 'antd';
            if (id.includes('vue') || id.includes('pinia')) return 'vue';
          }
        }
      }
    }
  };
});
