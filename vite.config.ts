import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1]
const defaultBase =
  process.env.GITHUB_ACTIONS && repoName && !repoName.endsWith('.github.io')
    ? `/${repoName}/`
    : '/'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.VITE_BASE_PATH || defaultBase,
  plugins: [vue()],
})
