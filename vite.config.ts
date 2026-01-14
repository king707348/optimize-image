import { defineConfig } from 'vite'

// https://vitejs.dev/config/
export default defineConfig({
  // 1. 開發伺服器設定
  server: {
    port: 3006, // 指定 Port
    open: true, // 自動開瀏覽器
    host: true,
  },

})