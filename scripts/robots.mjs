#!/usr/bin/env node
/**
 * robots.txt, written from the build mode rather than by hand.
 *
 * A preview build must not be indexed even if it is served publicly by accident — and the file
 * says so plainly, because noindex is a request, not a guarantee. A release build points at the
 * sitemap the build generates.
 */
import { writeFile } from 'node:fs/promises';

const release = process.env.RELEASE === '1';
const origin = process.env.SITE_URL || 'https://zeptosphere.org';
const base = (process.env.SITE_BASE || '/').replace(/\/+$/, '');

const body = release
  ? `User-agent: *\nAllow: /\n\nSitemap: ${origin}${base}/sitemap-index.xml\n`
  : `# Preview build — not for indexing.\nUser-agent: *\nDisallow: /\n`;

await writeFile('public/robots.txt', body);
console.log(`robots.txt: ${release ? 'release (allow, sitemap)' : 'preview (disallow)'}`);
