import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/MyDNA/', // Ensure this is exactly your repo name
  plugins: [
    react(),
    tailwindcss(),
  ],
})