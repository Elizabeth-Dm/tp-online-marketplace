import preact from '@preact/preset-vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [preact()],

  server: {
    proxy: {
      "/api": "http://localhost:3000",
    }}
})
