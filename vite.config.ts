import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  plugins: [
    {
      name: 'omit-booking-numbers',
      enforce: 'pre',
      transform(code, id) {
        if (id.includes('/pages/records/')) {
          return code.replace(/^\s*order_no:.*$/gm, '')
        }
      },
    },
    react(),
  ],
})
