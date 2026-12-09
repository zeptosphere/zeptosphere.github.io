/**
 * Post-build pass over the technical documents.
 *
 * Starlight builds its documents through its own markdown processor, and the publication's rehype
 * plugin — which wraps tables in a focusable scroll container and prefixes internal links with the
 * deployment base — does not run on them. Rather than replace Starlight's processor, the same three
 * transformations are applied to the generated HTML, where they are deterministic:
 *
 *   1. a <table> inside the document body is wrapped in <div class="table-scroll" tabindex="0">,
 *      so a table wider than the column can be scrolled with the keyboard (WCAG 2.1.1);
 *   2. a <pre> gains tabindex="0" for the same reason;
 *   3. an internal href/src gains the deployment base, so a project subpath build works.
 *
 * It also checks the assumption it depends on: tables in these documents do not nest.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { readdir } from 'node:fs/promises';
import path from 'node:path';

const OUT = process.env.OUT_DIR || 'dist';
const BASE = (process.env.SITE_BASE || '/').replace(/\/+$/, '');

const withBase = (url) => {
  if (!url.startsWith('/')) return url;
  if (!BASE) return url;
  if (url.startsWith(BASE + '/')) return url;
  if (url.startsWith('//')) return url;
  return BASE + url;
};

const wrapTables = (html) => {
  let out = '';
  let index = 0;
  let wrapped = 0;
  while (index < html.length) {
    const start = html.indexOf('<table', index);
    if (start === -1) { out += html.slice(index); break; }
    const before = html.slice(index, start);

    // Already inside a scroll container created by the plugin or an earlier run.
    const openTagEnd = html.indexOf('>', start);
    const end = html.indexOf('</table>', openTagEnd);
    if (end === -1) { out += html.slice(index); break; }

    const table = html.slice(start, end + '</table>'.length);
    if (/<table[^>]*>[\s\S]*<table/.test(table)) {
      throw new Error('nested table: the wrapper would be wrong');
    }

    out += before + `<div class="table-scroll" tabindex="0">${table}</div>`;
    wrapped += 1;
    index = end + '</table>'.length;
  }
  return { html: out, wrapped };
};

const fixLinks = (html) =>
  html.replace(/(href|src)="\/(?!\/)([^"]*)"/g, (match, attribute, rest) => {
    const value = `/${rest}`;
    const rewritten = withBase(value);
    return rewritten === value ? match : `${attribute}="${rewritten}"`;
  });

const fixPre = (html) => html.replace(/<pre(?![^>]*tabindex)/g, '<pre tabindex="0"');

const walk = async (dir) => {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else if (entry.name === 'index.html') files.push(full);
  }
  return files;
};

const files = await walk(OUT);
let documents = 0;
let tables = 0;
let links = 0;
let pres = 0;

for (const file of files) {
  const original = readFileSync(file, 'utf8');
  if (!original.includes('sl-markdown-content')) continue;

  const { html: wrapped, wrapped: count } = wrapTables(original);
  const withPre = fixPre(wrapped);
  const withLinks = fixLinks(withPre);
  if (withLinks === original) continue;

  documents += 1;
  tables += count;
  pres += (withPre.match(/<pre tabindex="0"/g) || []).length - (original.match(/<pre tabindex="0"/g) || []).length;
  links += (withLinks.match(/(href|src)="\//g) || []).length - (original.match(/(href|src)="\//g) || []).length;
  writeFileSync(file, withLinks);
}

console.log(`documents: ${documents} · tables wrapped: ${tables} · code blocks focusable: ${pres} · links rebased: ${links}`);
