import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

const toPosix = (p) => p.split(path.sep).join('/')

export default defineConfig({
  plugins: [react()],
  base: './',
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `
          @use "${toPosix(path.resolve(__dirname, 'src/styles/_variables.scss'))}" as var;
          @use "${toPosix(path.resolve(__dirname, 'src/styles/_mixins.scss'))}" as mixins;
        `
      }
    }
  }
})