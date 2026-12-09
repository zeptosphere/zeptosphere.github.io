/**
 * The search index, built after the site.
 *
 * Pagefind used to arrive with the document framework. The index is a property of the built HTML,
 * not of a framework, so it is built here from whatever directory the build wrote — which is what
 * makes it work for the root build and for a subpath build without a second configuration.
 *
 * The UI reads its own files from /pagefind/, so the directory is always written inside the output.
 */
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';

const OUT = process.env.OUT_DIR || 'dist';

if (!existsSync(OUT)) {
  console.error(`search index: ${OUT} does not exist; build first`);
  process.exit(1);
}

const args = ['--site', OUT, '--output-subdir', 'pagefind'];
console.log(`search index: ${OUT}`);
execFileSync(path.join('node_modules', '.bin', 'pagefind'), args, { stdio: 'inherit' });
