/**
 * Write the edited objects back into the repository.
 *
 *   node scripts/morpheus-export.mjs            # write the files and reseal the package
 *   node scripts/morpheus-export.mjs --dry-run  # say what would change, write nothing
 *
 * The Morpheus space is the working copy while a page is being edited; the repository is the
 * record. This is the step that joins them: every Document object whose Markdown differs from its
 * file is written to `content-source/<source>`, and the package is resealed so the build will run.
 *
 * It does not build, commit or deploy — those are separate and deliberate.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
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

const apiKey = await key();
const response = await fetch(`${BASE}/objects?type=Document`, {
  headers: { 'x-api-key': apiKey },
});
if (!response.ok) throw new Error(`GET /objects -> ${response.status}`);
const { '@graph': documents = [] } = await response.json();

const written = [];
const missing = [];

for (const doc of documents) {
  if (!doc.source || typeof doc.markdown !== 'string') continue;
  const file = path.join(ROOT, 'content-source', doc.source);
  let onDisk = null;
  try {
    onDisk = await readFile(file, 'utf8');
  } catch {
    missing.push(doc.source);
    continue;
  }
  if (onDisk === doc.markdown) continue;
  written.push({ route: doc.route, source: doc.source, file, markdown: doc.markdown });
}

if (!written.length) {
  console.log(`export: ${documents.length} documents, all identical to their files`);
  process.exit(0);
}

for (const item of written) {
  console.log(`${dryRun ? 'would write' : 'write'}  ${item.route}  →  content-source/${item.source}`);
  if (!dryRun) await writeFile(item.file, item.markdown);
}

if (missing.length) {
  console.log(`\n${missing.length} document(s) whose source file is not in content-source/ — not written:`);
  for (const source of missing) console.log(`  ${source}`);
}

if (!dryRun) {
  execFileSync('node', ['scripts/reseal.mjs'], { cwd: ROOT, stdio: 'inherit' });
}

console.log(`\n${dryRun ? 'dry run: ' : ''}${written.length} page(s) ${dryRun ? 'would be ' : ''}exported`);
