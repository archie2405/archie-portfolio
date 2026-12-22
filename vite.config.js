import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative paths work on both Vercel's domain root and GitHub Pages subpaths.
  base: './',
})
