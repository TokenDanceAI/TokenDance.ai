import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { existsSync, readFileSync } from 'node:fs';

let outputDirectory;

export default defineConfig({
  site: 'https://tokendance.ai',
  output: 'static',
  trailingSlash: 'always',
  fonts: [
    {
      name: 'Inter Variable',
      cssVariable: '--font-inter',
      provider: fontProviders.local(),
      display: 'swap',
      fallbacks: ['sans-serif'],
      options: {
        variants: [
          {
            src: ['./node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'],
            weight: '100 900',
            style: 'normal',
          },
        ],
      },
    },
  ],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', { path: 'zh', codes: ['zh-Hans'] }],
    routing: { prefixDefaultLocale: false },
  },
  vite: { plugins: [tailwindcss()] },
  integrations: [
    react(),
    mdx(),
    {
      name: 'tokendance-sitemap-output',
      hooks: {
        'astro:config:done': ({ config }) => {
          outputDirectory = config.outDir;
        },
      },
    },
    sitemap({
      filter: (page) => {
        const { pathname } = new URL(page);
        if (!pathname.endsWith('/')) return false;
        const file = new URL(`.${pathname}index.html`, outputDirectory);
        if (!existsSync(file)) return false;
        const head = readFileSync(file, 'utf8').split('</head>')[0];
        return (
          !/<meta[^>]+name="robots"[^>]+content="[^"]*noindex/.test(head) &&
          head.includes(`rel="canonical" href="${page}"`)
        );
      },
      // Article alternates come from their actual translation keys in the page head.
      // Avoid inventing sitemap alternates for untranslated or differently named posts.
    }),
  ],
  build: { inlineStylesheets: 'auto' },
});
