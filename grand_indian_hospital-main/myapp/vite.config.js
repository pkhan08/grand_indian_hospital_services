import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages project-site URL: /grand_indian_hospital_services/
export default defineConfig({
  base: '/grand_indian_hospital_services/',
  plugins: [react(), tailwindcss()],
})
