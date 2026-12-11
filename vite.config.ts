import path from 'path'
import react from '@vitejs/plugin-react-swc'
import { defineConfig, loadEnv } from 'vite'

import { contactApiPlugin } from './server/vite-contact'

export default defineConfig(({ mode, isSsrBuild }) => {
  const env = {
    ...loadEnv(mode, process.cwd(), ''),
    ...process.env,
    NODE_ENV: mode === 'production' ? 'production' : 'development',
  }
  return {
    plugins: [react(), contactApiPlugin(env)],
    resolve: { alias: { '@': path.resolve(__dirname, './src') } },
    build: isSsrBuild
      ? {}
      : {
          rollupOptions: {
            input: {
              main: path.resolve(__dirname, 'index.html'),
              emailPreview: path.resolve(__dirname, 'teste-email/index.html'),
            },
          },
        },
  }
})
