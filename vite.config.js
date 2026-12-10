import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

// The repository is served at https://hussaindev-mdu.github.io/josquadsolutions/.
const REPO_NAME = 'josquadsolutions'

// GitHub Pages SPA fallback: serve index.html for unknown routes via 404.html.
function spaFallback() {
  let outDir = 'dist'
  return {
    name: 'gh-pages-spa-404',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      fs.copyFileSync(path.join(outDir, 'index.html'), path.join(outDir, '404.html'))
    },
  }
}

export default defineConfig({
  base: `/${REPO_NAME}/`,
  plugins: [react(), spaFallback()],
  build: { target: 'es2020' },
})
