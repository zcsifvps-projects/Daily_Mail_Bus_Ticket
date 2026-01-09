import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      // Enable polling to improve reliability on Windows/WSL and mounted drives
      usePolling: true,
      interval: 100,
    },
  },
})