// @ts-check
import { defineConfig } from 'astro/config';

// Published as a GitHub Pages project site: https://santerijps.github.io/tree-of-jesse/
export default defineConfig({
  site: 'https://santerijps.github.io',
  base: '/tree-of-jesse',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
