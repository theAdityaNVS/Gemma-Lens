import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 3000,
    open: true,
    cors: true,
    proxy: {
      '/lmstudio-proxy': {
        target: 'http://localhost:1234',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/lmstudio-proxy/, '')
      }
    }
  }
});
