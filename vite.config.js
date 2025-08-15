import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// yahan apna GitHub repo ka naam sahi case me likho
export default defineConfig({
  plugins: [react()],
  base: '/React-useState-Practice/',
})