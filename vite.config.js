import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  assetsInclude: ["**/*.png", "**/*.PNG"], // Add this line to include .png and .PNG files
  build: {
    // The 3D canvases are lazy-loaded, so three.js arrives in its own large
    // chunk after the page has rendered; that chunk's size is expected.
    chunkSizeWarningLimit: 1000,
  },
})
