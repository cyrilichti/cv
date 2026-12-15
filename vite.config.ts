import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'

export default defineConfig(({ command, isPreview }) => ({
  base: command === 'serve' && !isPreview ? '/cv' : '/cv/',
  plugins: [react(), svgr()],
  server: {
    port: 3001
  }
}))
