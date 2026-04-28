import { defineConfig } from 'vite'
import devServer from '@hono/vite-dev-server'
import { inertiaPages } from '@hono/inertia/vite'
import ssrPlugin from 'vite-ssr-components/plugin'

export default defineConfig({
  plugins: [
    devServer({
      entry: 'app/server.ts',
    }),
    inertiaPages({
      pagesDir: 'app/pages',
      outFile: 'app/pages.gen.ts',
      serverModule: './server',
    }),
    ssrPlugin(),
  ],
})
