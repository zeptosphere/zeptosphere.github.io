/**
 * Put every published page into the Morpheus space as a Document object, so it can be edited in the
 * /edit/ app rather than in a text file.
 *
 *   node scripts/morpheus-seed.mjs            # create or update the objects
 *   node scripts/morpheus-seed.mjs --dry-run  # say what would happen
 *
 * The object holds the file byte for byte — frontmatter and body — so exporting it writes back
 * exactly what was read, and an unedited page round-trips unchanged.
 *
 * Server and key: MORPHEUS_URL (default http://127.0.0.1:5010) and MORPHEUS_KEY, or the dev key in
 * ~/morpheus/config.json. The key is never printed.
 */
import { readFile, stat } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';

const ROOT = process.cwd();
const BASE = process.env.MORPHEUS_URL || 'http://127.0.0.1:5010';
const dryRun = process.argv.includes('--dry-run');

async function key() {
  if (process.env.MORPHEUS_KEY) return process.env.MORPHEUS_KEY.trim();
  const config = JSON.parse(await readFile(path.join(homedir(), 'morpheus/config.json'), 'utf8'));
  if (!config.dev_api_key) throw new Error('no dev_api_key in ~/morpheus/config.json');
  return config.dev_api_key.trim();
}

const SECTIONS = {
  start: 'Start here',
  explore: 'Explore',
  architecture: 'Architecture',
  build: 'Build',
  participate: 'Participate',
};
const sectionFor = (route) => SECTIONS[route.split('/')[1]] || 'Other';

const id = (route) => `documents/${route.replace(/^\/|\/$/g, '').replace(/\//g, '-')}`;

const api = async (method, route, body, apiKey) => {
  const response = await fetch(BASE + route, {
    method,
    headers: { 'content-type': 'application/json', 'x-api-key': apiKey },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await response.text();
  if (!response.ok) throw new Error(`${method} ${route} -> ${response.status} ${text.slice(0, 200)}`);
  return text ? JSON.parse(text) : null;
};

const { routes } = JSON.parse(await readFile(path.join(ROOT, 'src/data/routes.json'), 'utf8'));
const apiKey = await key();

let created = 0;
let updated = 0;

// One listing rather than a GET per object: an id containing a slash is not addressable as
// /objects/<id>, so the objects are compared from the collection instead.
const existingGraph = await api('GET', '/objects?type=Document', null, apiKey);
const existing = new Map((existingGraph?.['@graph'] || []).map((doc) => [doc['@id'], doc]));

for (const entry of routes) {
  const file = path.join(ROOT, 'content-source', entry.source);
  const markdown = await readFile(file, 'utf8');
  const { mtime } = await stat(file);
  const object = {
    '@context': 'https://sodea.org/context/1',
    '@id': id(entry.route),
    '@type': 'Document',
    route: entry.route,
    slug: id(entry.route),
    title: entry.title,
    source: entry.source,
    section: sectionFor(entry.route),
    category: 'zs site',
    body: markdown,
    format: 'markdown',
    fileModified: new Date(mtime).toISOString(),
  };

  const before = existing.get(object['@id']);

  if (before) {
    if (before.body === markdown && before.section === object.section
        && before.category === object.category) {
      console.log(`same     ${entry.route}`);
      continue;
    }
    if (!dryRun) await api('PUT', `/objects/${encodeURI(object['@id'])}`, object, apiKey);
    updated += 1;
    console.log(`update   ${entry.route}`);
  } else {
    if (!dryRun) await api('PUT', `/objects/${encodeURI(object['@id'])}`, object, apiKey);
    created += 1;
    console.log(`create   ${entry.route}`);
  }
}

console.log(`\n${dryRun ? 'dry run: ' : ''}${created} created, ${updated} updated of ${routes.length} pages`);
