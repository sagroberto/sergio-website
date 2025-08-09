// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
devToolbar: false
// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },
    devToolbar: {
    enabled: false
  }
});