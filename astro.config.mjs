// @ts-check
import { defineConfig } from 'astro/config';
import { codeWindow, comicTheme } from './src/shiki.mjs';

// GitHub Pages serves a project repo under /<repo>; the deploy workflow passes it in BASE_PATH.
export default defineConfig({
  site: 'https://nicoabarca.github.io',
  base: process.env.BASE_PATH || '/',
  markdown: {
    shikiConfig: {
      theme: comicTheme,
      transformers: [codeWindow()],
    },
  },
});
