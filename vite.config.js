import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: './index.html',
        wishlist: './wishlist.html',
        view: './view.html',
        register: './register.html',
        login: './login.html',
        shop : './shop.html',
        account : './account.html',
        checkout : './checkout.html',
      }
    }
  },
  plugins: [
    tailwindcss(),
  ],
})