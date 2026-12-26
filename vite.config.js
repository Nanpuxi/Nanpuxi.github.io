import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const buildVersion = process.env.GITHUB_SHA || new Date().toISOString()

export default defineConfig({
  plugins: [
    vue(),
    {
      name: 'site-version',
      generateBundle() {
        this.emitFile({
          type: 'asset',
          fileName: 'version.json',
          source: JSON.stringify({ version: buildVersion })
        })
      }
    }
  ],
  publicDir: 'public',
  build: {
    outDir: 'dist'
  }
})
