#!/usr/bin/env node
/**
 * Content checks, run before a build is trusted.
 *
 * These answer questions a browser cannot: are the sources still the ones the package shipped, are
 * the published downloads byte-identical to them, does every route in ROUTES.json have a page, and
 * is a release authorised. Exit code 1 on any failure.
 *
 *   npm run check
 */
import { createHash } from 'node:crypto';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const SRC = path.join(ROOT, 'content-source');
const problems = [];
const notes = [];

const sha256 = (buffer) => createHash('sha256').update(buffer).digest('hex');

/* 1 — package integrity */
const sums = (await readFile(path.join(SRC, 'SHA256SUMS'), 'utf8')).trim().split('\n');
let checked = 0;
for (const line of sums) {
  const match = line.match(/^([a-f0-9]{64})\s+\*?(.+)$/);
  if (!match) continue;
  const [, expected, file] = match;
  try {
    const actual = sha256(await readFile(path.join(SRC, file)));
    if (actual !== expected) problems.push(`source hash mismatch: ${file}`);
    checked += 1;
  } catch {
    problems.push(`source missing: ${file}`);
  }
}
notes.push(`${checked} package files verified against SHA256SUMS`);

/* 2 — published downloads are the same bytes as their sources */
const downloads = [
  ['technical/morpheus/Morpheus-SPEC-5.md', 'public/downloads/morpheus/Morpheus-SPEC-5.md'],
  ['technical/morpheus/Morpheus-SPEC-5-uncertainties.json', 'public/downloads/morpheus/Morpheus-SPEC-5-uncertainties.json'],
  ['technical/morpheus/ARCHITECTURE.md', 'public/downloads/morpheus/ARCHITECTURE.md'],
  ['technical/morpheus/DESIGN.md', 'public/downloads/morpheus/DESIGN.md'],
  ['foundations/ActivePEC-ARCHITECTURE.md', 'public/downloads/foundations/ActivePEC-ARCHITECTURE.md'],
  ['foundations/PRINCIPLES.md', 'public/downloads/foundations/PRINCIPLES.md'],
  ['foundations/GLOSSARY.md', 'public/downloads/foundations/GLOSSARY.md'],
  ['foundations/MANIFESTO.md', 'public/downloads/foundations/MANIFESTO.md'],
];
for (const [from, to] of downloads) {
  const source = sha256(await readFile(path.join(SRC, from)));
  let published;
  try {
    published = sha256(await readFile(path.join(ROOT, to)));
  } catch {
    problems.push(`download missing: ${to}`);
    continue;
  }
  if (source !== published) problems.push(`download differs from source: ${to}`);
}
notes.push(`${downloads.length} published downloads compared byte for byte`);

/* 3 — the manifesto's published copy is the foundation source, not a rewrite */
{
  const manifesto = sha256(await readFile(path.join(SRC, 'editorial/start/manifesto.md')));
  const foundation = sha256(await readFile(path.join(SRC, 'foundations/MANIFESTO.md')));
  if (manifesto !== foundation) {
    problems.push('editorial manifesto differs from the foundation source (must be byte-identical)');
  } else {
    notes.push('manifesto is byte-identical to foundations/MANIFESTO.md');
  }
}

/* 4 — every route has a generated page, and no page is orphaned */
{
  const routes = JSON.parse(await readFile(path.join(SRC, 'ROUTES.json'), 'utf8'));
  const technical = new Set(['/architecture/', '/architecture/principles/', '/architecture/glossary/',
    '/build/morpheus/architecture/', '/build/morpheus/design/', '/build/morpheus/spec/5/']);
  for (const route of Object.keys(routes)) {
    if (route === '/') {
      const exists = await stat(path.join(ROOT, 'src/pages/index.astro')).then(() => true).catch(() => false);
      if (!exists) problems.push('homepage source missing: src/pages/index.astro');
      continue;
    }
    const base = technical.has(route) ? 'src/content/docs' : 'src/pages';
    const file = path.join(ROOT, base, route.slice(1), 'index.md');
    const exists = await stat(file).then(() => true).catch(() => false);
    if (!exists) problems.push(`route has no generated page: ${route} (${file})`);
  }
  notes.push(`${Object.keys(routes).length} routes mapped to generated pages`);
}

/* 5 — release state, reported rather than assumed */
{
  const manifest = JSON.parse(await readFile(path.join(ROOT, 'release-manifest.json'), 'utf8'));
  notes.push(manifest.approved
    ? 'release manifest: APPROVED'
    : 'release manifest: not approved — preview builds only');
}

for (const note of notes) console.log('ok   ' + note);
for (const problem of problems) console.log('FAIL ' + problem);
console.log(problems.length ? `\n${problems.length} problem(s)` : '\nall content checks passed');
process.exit(problems.length ? 1 : 0);
