import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { reactChunk } from './vite.shared.ts'

export default defineConfig({
  plugins: [react()],
  publicDir: 'icon-site/public',
  build: reactChunk,
})
