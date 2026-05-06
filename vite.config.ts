import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vuetify from 'vite-plugin-vuetify'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/vue-todo/' : '/',
  plugins: [
    vue(),
    vuetify({ autoImport: true })
  ]
})
