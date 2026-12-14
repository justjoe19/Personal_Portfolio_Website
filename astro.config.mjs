import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// Blog post dates for the sitemap's <lastmod>, read from each post's frontmatter
// (updatedDate, else pubDate). Only pages with a real "last changed" date get one.
const blogDir = new URL('./src/content/blog/', import.meta.url);
const postDates = Object.fromEntries(
  readdirSync(blogDir)
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .map((f) => {
      const fm = readFileSync(new URL(f, blogDir), 'utf8').split('---')[1] ?? '';
      const pick = (key) => fm.match(new RegExp(`^${key}:\\s*["']?([^"'\\n]+)`, 'm'))?.[1];
      return [`https://michiana.dev/blog/${f.replace(/\.md$/, '')}/`, new Date(pick('updatedDate') ?? pick('pubDate'))];
    })
    .filter(([, d]) => !Number.isNaN(d.valueOf())),
);
const newestPost = new Date(Math.max(...Object.values(postDates).map((d) => d.valueOf())));

// https://astro.build/config
export default defineConfig({
  site: 'https://michiana.dev',
  // Inline CSS into each page: removes a render-blocking request, which is the main LCP cost on mobile.
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [
    react(),
    sitemap({
      serialize(item) {
        const date = postDates[item.url] ?? (item.url === 'https://michiana.dev/blog/' ? newestPost : undefined);
        if (date) item.lastmod = date.toISOString();
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
