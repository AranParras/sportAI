import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [],
      manifest: {
        name: 'SportAI',
        short_name: 'SportAI',
        description: 'El teu entrenador esportiu intel·ligent',
        theme_color: '#071426',
        background_color: '#071426',
        display: 'standalone',
        orientation: 'portrait',
        lang: 'ca',
        icons: [
          { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }
        ]
      }
    })
  ]
})