import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
    proxy: {
      // AI 채팅 SSE 요청 프록시 (중요!)
      '/chat': {
        target: 'http://localhost:8085',  // Spring Boot 백엔드
        changeOrigin: true,
        secure: false,
        ws: true, // WebSocket도 필요하면
      },
      // 다른 API도 프록시 (선택)
      '/api': {
        target: 'http://localhost:8085',
        changeOrigin: true,
        secure: false,
      },
    },
  },
})