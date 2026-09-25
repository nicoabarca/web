// @ts-check
import { defineConfig } from 'astro/config';
import { codeWindow, comicTheme } from './src/shiki.mjs';

export default defineConfig({
  site: 'https://nicolasabarca.dev',
  markdown: {
    shikiConfig: {
      theme: comicTheme,
      transformers: [codeWindow()],
    },
  },
});
