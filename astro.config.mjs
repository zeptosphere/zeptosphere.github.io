import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypePublish, { rehypeChapters } from './src/plugins/rehype-publish.mjs';
import remarkMermaidStatic from './src/plugins/remark-mermaid-static.mjs';

const base = process.env.SITE_BASE || '/';

export default defineConfig({
  site: process.env.SITE_URL || 'https://zeptosphere.org',
  base,
  trailingSlash: 'always',
  outDir: process.env.OUT_DIR || './dist',
  // The preview is opened from the laptop and the phone over Tailscale, so those host names
  // must be allowed; everything else keeps the default protection.
  server: { host: true, allowedHosts: ['mac-mini', 'mac-mini.tail724e49.ts.net', '.ts.net', '192.168.1.34', '100.103.54.79'] },
  preview: { host: true, allowedHosts: ['mac-mini', 'mac-mini.tail724e49.ts.net', '.ts.net', '192.168.1.34', '100.103.54.79'] },
  build: { format: 'directory' },
  integrations: [sitemap()],
  markdown: {
    // Code is shown as the publication shows it — monospaced, on the panel colour — rather than in a
    // syntax theme that belongs to another design.
    syntaxHighlight: false,
    remarkPlugins: [[remarkMermaidStatic, { base }]],
    rehypePlugins: [[rehypePublish, { base }], [rehypeChapters, {}]],
  },
});
