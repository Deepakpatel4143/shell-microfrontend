import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'shell',
      remotes: {
        profile: 'http://localhost:4002/assets/remoteEntry.js',
      },
      shared: ['react', 'react-dom', '@mui/material', '@emotion/react', '@emotion/styled', 'zustand']
    })
  ],
  build: {
    modulePreload: false,
    target: 'esnext',
    minify: false,
    cssCodeSplit: false
  },
  server: {
    port: 4001
  },
  preview: {
    port: 4001
  }
})