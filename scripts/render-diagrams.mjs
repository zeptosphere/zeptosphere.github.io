#!/usr/bin/env node
/**
 * Render every Mermaid diagram in the published sources to static SVG, at build time.
 *
 * Two renders per diagram — the light theme and the dark theme — so a diagram stays legible
 * whichever theme the reader chose, and so no browser has to run Mermaid to read a page.
 *
 * Renders are cached by content hash: re-running after an editorial change redraws only what
 * changed. The renderer is mermaid-cli with a pinned version, driven by the system Chrome via
 * puppeteer.json; there is no remote rendering service and no network dependency at page load.
 *
 *   node scripts/render-diagrams.mjs [--force]
 */
import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';
import { diagramHash } from '../src/lib/diagram.mjs';

const run = promisify(execFile);
const ROOT = process.cwd();
const OUT = path.join(ROOT, 'public/diagrams');
const MMDC = path.join(ROOT, 'node_modules/.bin/mmdc');
const CONFIG = path.join(ROOT, 'scripts/puppeteer.json');
const force = process.argv.includes('--force');

/** Only the sources that become pages; the internal briefs are not rendered.
 *
 * The list comes from the generated route table rather than from the package's ROUTES.json, so a
 * page added outside the package — /start/positioning/ — has its diagrams rendered too.
 */
const { routes } = JSON.parse(await readFile(path.join(ROOT, 'src/data/routes.json'), 'utf8'));
const sources = [...new Set(routes.map((entry) => entry.source))];

const blocks = [];
for (const source of sources) {
  const text = await readFile(path.join(ROOT, 'content-source', source), 'utf8');
  for (const match of text.matchAll(/```mermaid\n([\s\S]*?)```/g)) {
    blocks.push(match[1]);
  }
}

const unique = new Map();
for (const block of blocks) unique.set(diagramHash(block), block);

await mkdir(OUT, { recursive: true });
await mkdir(path.join(ROOT, 'tmp-diagrams'), { recursive: true });

let rendered = 0;
let skipped = 0;
const failures = [];

const jobs = [...unique.entries()];
const CONCURRENCY = 4;

async function renderOne([hash, source]) {
  const light = path.join(OUT, `${hash}.svg`);
  const dark = path.join(OUT, `${hash}-dark.svg`);
  if (!force && existsSync(light) && existsSync(dark)) { skipped += 1; return; }

  const mmd = path.join(ROOT, 'tmp-diagrams', `${hash}.mmd`);
  const configLight = path.join(ROOT, 'tmp-diagrams', `${hash}.light.json`);
  const configDark = path.join(ROOT, 'tmp-diagrams', `${hash}.dark.json`);
  await writeFile(mmd, source);
  await writeFile(configLight, JSON.stringify({
    theme: 'base',
    themeVariables: {
      background: '#F8F7F3',
      primaryColor: '#FFFFFF',
      primaryTextColor: '#19272E',
      primaryBorderColor: '#647783',
      lineColor: '#52636C',
      secondaryColor: '#EDEFEF',
      tertiaryColor: '#F8F7F3',
      fontFamily: 'Helvetica, Arial, sans-serif',
      fontSize: '15px',
    },
  }));
  await writeFile(configDark, JSON.stringify({
    theme: 'base',
    themeVariables: {
      background: '#19272E',
      primaryColor: '#22343D',
      primaryTextColor: '#E7EFF1',
      primaryBorderColor: '#91A5AE',
      lineColor: '#B9C9D1',
      secondaryColor: '#101C23',
      tertiaryColor: '#19272E',
      fontFamily: 'Helvetica, Arial, sans-serif',
      fontSize: '15px',
    },
  }));

  try {
    for (const [out, config] of [[light, configLight], [dark, configDark]]) {
      await run(MMDC, ['-i', mmd, '-o', out, '-p', CONFIG, '-c', config, '-b', 'transparent', '-q'],
        { timeout: 60000 });
    }
    rendered += 1;
  } catch (error) {
    failures.push({ hash, error: String(error.message).split('\n')[0].slice(0, 200) });
  }
}

for (let index = 0; index < jobs.length; index += CONCURRENCY) {
  await Promise.all(jobs.slice(index, index + CONCURRENCY).map(renderOne));
}

await rm(path.join(ROOT, 'tmp-diagrams'), { recursive: true, force: true });

const files = await readdir(OUT);
const bytes = (await Promise.all(files.map(async (file) =>
  (await readFile(path.join(OUT, file))).length))).reduce((a, b) => a + b, 0);

console.log(`diagrams: ${unique.size} unique in ${blocks.length} blocks | rendered ${rendered}, cached ${skipped}, failed ${failures.length}`);
console.log(`output: ${files.length} SVG files, ${(bytes / 1024 / 1024).toFixed(1)} MB`);
for (const failure of failures) console.log(`  FAILED ${failure.hash}: ${failure.error}`);
if (failures.length) process.exit(1);
