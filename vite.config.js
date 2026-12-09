import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/mind-match-game/',
  plugins: [react()],
  devtools: false,
  server: {
    open: true,
  }
})

