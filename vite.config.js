import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/EKAGRA/',
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
})