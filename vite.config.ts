import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function asyncCss(): Plugin {
  return {
    name: 'async-css',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml(html) {
      return html.replace(
        /<link rel="stylesheet" crossorigin href="(\/assets\/[^"]+\.css)">/g,
        '<link rel="preload" as="style" href="$1" onload="this.onload=null;this.rel=\'stylesheet\'" crossorigin>' +
          '<noscript><link rel="stylesheet" crossorigin href="$1"></noscript>',
      )
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), asyncCss()],
  build: {
    modulePreload: { polyfill: false },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react-router') || id.includes('node_modules/@remix-run')) {
            return 'router'
          }
          if (id.includes('node_modules/lucide-react')) return 'icons'
        },
      },
    },
  },
})