import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/FINAL_PROJECT_USERDSGN/',
  plugins: [
    react(),
    tailwindcss(),
  ],
})