import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import whatsappApiDevPlugin from './scripts/whatsappDevPlugin.mjs'

export default defineConfig({
  plugins: [react(), whatsappApiDevPlugin()],
  ssgOptions: {
    script: 'async',
    formatting: 'none',
    dirStyle: 'nested',
    // Fonts use font-display: swap; preloading them only slowed the hero image on mobile
    beastiesOptions: { preloadFonts: false },
    // Head tags are injected at the top of <head>; keep <meta charset> first, as browsers expect
    onPageRendered: (route, html) => {
      const charset = '<meta charset="UTF-8">'
      return html.replace(charset, '').replace('<head>', '<head>' + charset)
    },
  },
})
