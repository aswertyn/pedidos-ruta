import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'PORT')
  const backendPort = process.env.PORT || env.PORT || '3001'

  return {
    plugins: [react()],
	
	//
	base: mode === 'production' ? '/PedidosRuta/' : '/',
    // Proxy para conectar con el backend durante el desarrollo.
    server: {
      proxy: {
        '/api': {
          target: `http://localhost:${backendPort}`,
          changeOrigin: true,
        },
      },
    },
  }
})
