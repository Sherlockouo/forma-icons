import { defineConfig } from '@playwright/test'
const baseURL = 'http://127.0.0.1:4351'
export default defineConfig({
  testDir: './icon-site',
  use: { baseURL, channel: process.env.BROWSER_CHANNEL },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4351 --strictPort',
    url: baseURL,
  },
})
