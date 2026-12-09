import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import rehypePublish from './src/plugins/rehype-publish.mjs';
import remarkMermaidStatic from './src/plugins/remark-mermaid-static.mjs';

const base = process.env.SITE_BASE || '/';

export default defineConfig({
  site: process.env.SITE_URL || 'https://activepec.org',
  base,
  trailingSlash: 'always',
  outDir: process.env.OUT_DIR || './dist',
  build: { format: 'directory' },
  markdown: {
    remarkPlugins: [[remarkMermaidStatic, { base }]],
    rehypePlugins: [[rehypePublish, { base }]],
  },
  integrations: [
    starlight({
      title: 'ActivePEC',
      description: 'Active Persistent Entity Computing — computing beyond applications.',
      favicon: '/assets/brand/mark.svg',
      components: { PageTitle: './src/components/starlight/PageTitle.astro' },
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
