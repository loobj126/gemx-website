import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// Pages are pre-rendered static HTML; only /api/contact runs as a Vercel Function.
export default defineConfig({
  site: 'https://gemx.com.my',
  output: 'static',
  adapter: vercel(),
  trailingSlash: 'ignore',
});
