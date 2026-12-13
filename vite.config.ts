import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuración de Vite
export default defineConfig({
  plugins: [react()],

  // Ruta base para GitHub Pages
  base: '/detector-acustico-selectivo/',
})