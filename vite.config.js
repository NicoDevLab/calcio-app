import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Il frontend chiama /api/... e Vite inoltra al backend Spring Boot,
      // cosi in sviluppo non ci sono problemi di CORS.
      '/api': 'http://localhost:8080',
    },
  },
})
