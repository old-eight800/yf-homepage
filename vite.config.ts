import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages 项目页路径为 /yf-homepage/
// Cloudflare Pages 若挂在根域名，可把 GH_PAGES 设为 false 或改用环境变量
const base =
  process.env.GITHUB_PAGES === 'true' || process.env.GITHUB_ACTIONS === 'true'
    ? '/yf-homepage/'
    : '/'

export default defineConfig({
  base,
  plugins: [react()],
})
