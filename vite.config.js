import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'  // ← You must import this
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),         // React plugin
    tailwindcss(),   // Tailwind plugin
  ],
})
