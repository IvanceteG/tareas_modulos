import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    proxy: {
      // El navegador pide /api/auth/login
      // rewrite lo convierte en /api/auth/login en Railway (sin duplicar /api)
      '/api': {
        target: 'https://apitareasjs-production.up.railway.app',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path, // mantiene la ruta tal cual: /api/... → /api/...
      },
    },
  },
})
