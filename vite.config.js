import { defineConfig as definirConfiguration } from 'vite'
import extensionReact from '@vitejs/plugin-react'

export default definirConfiguration({
  plugins: [extensionReact()],
  test: {
    environment: 'jsdom',
    setupFiles: './tests/configTests.js',
    globals: true,
    pool: 'vmThreads',
  },
})
