import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import rehypePublish, { rehypeChapters } from './src/plugins/rehype-publish.mjs';
import remarkMermaidStatic from './src/plugins/remark-mermaid-static.mjs';

const base = process.env.SITE_BASE || '/';

export default defineConfig({
  site: process.env.SITE_URL || 'https://activepec.org',
  base,
  trailingSlash: 'always',
  outDir: process.env.OUT_DIR || './dist',
  // The preview is opened from the laptop and the phone over Tailscale, so those host names
  // must be allowed; everything else keeps the default protection.
  server: { host: true, allowedHosts: ['mac-mini', 'mac-mini.tail724e49.ts.net', '.ts.net', '192.168.1.34', '100.103.54.79'] },
  preview: { host: true, allowedHosts: ['mac-mini', 'mac-mini.tail724e49.ts.net', '.ts.net', '192.168.1.34', '100.103.54.79'] },
  build: { format: 'directory' },
  markdown: {
    remarkPlugins: [[remarkMermaidStatic, { base }]],
    rehypePlugins: [[rehypePublish, { base }], [rehypeChapters, {}]],
  },
  integrations: [
    starlight({
      title: 'ActivePEC',
      description: 'Active Persistent Entity Computing — computing beyond applications.',
      favicon: '/assets/brand/mark.svg',
      components: {
        PageTitle: './src/components/starlight/PageTitle.astro',
        SiteTitle: './src/components/starlight/SiteTitle.astro',
        Header: './src/components/starlight/Header.astro',
        ThemeSelect: './src/components/starlight/ThemeSelect.astro',
        Search: './src/components/starlight/Search.astro',
        Footer: './src/components/starlight/Footer.astro',
      },
      // Expressive Code wraps every block in a <figure> whose scrolling <pre> is not keyboard
      // reachable (WCAG 2.1.1). Plain code blocks are used instead; see DEVIATIONS.md.
      expressiveCode: false,
      customCss: ['./src/styles/tokens.css', './src/styles/technical.css'],
      sidebar: [
        { label: 'Start here', link: '/start/' },
        { label: 'Explore', link: '/explore/' },
        { label: 'Architecture', items: [
          { label: 'System architecture', link: '/architecture/' },
          { label: 'Principles', link: '/architecture/principles/' },
          { label: 'Glossary', link: '/architecture/glossary/' },
          { label: 'The atlas', link: '/architecture/atlas/' },
        ] },
        { label: 'Build', items: [
          { label: 'Build overview', link: '/build/' },
          { label: 'Morpheus overview', link: '/build/morpheus/' },
          { label: 'Component architecture', link: '/build/morpheus/architecture/' },
          { label: 'Functional design', link: '/build/morpheus/design/' },
          { label: 'SPEC-5', link: '/build/morpheus/spec/5/' },
          { label: 'Conformance', link: '/build/morpheus/conformance/' },
        ] },
        { label: 'Participate', link: '/participate/' },
      ],
    }),
  ],
});
