import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
                  import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
  ],
  base: '/',
                 server: {
                  host: true,
                  port: 8086
                 },
   resolve: {
          alias: {'@': fileURLToPath(new URL('./src', import.meta.url))},
        },
})
