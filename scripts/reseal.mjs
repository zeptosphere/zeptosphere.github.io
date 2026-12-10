#!/usr/bin/env node
/**
 * Re-seal the construction package after an editorial change.
 *
 * content-source/ is supplied material and every file in it is recorded by hash; prepare.mjs
 * refuses to build if a file no longer matches. That seal is the reason a page cannot drift from
 * its source — and it is also why an edit breaks the build until it is renewed.
 *
 * This writes the manifest again, from the files on disk, keeping the list and the format:
 *
 *   node scripts/reseal.mjs            # renew SHA256SUMS
 *   node scripts/reseal.mjs --dry-run  # say what would change, write nothing
 *
 * The seal records integrity, not authorship: after this runs, the package matches the working
 * tree again, and the git history of that tree is what records who changed what.
 */
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const SRC = path.join(ROOT, 'content-source');
const MANIFEST = path.join(SRC, 'SHA256SUMS');
const dryRun = process.argv.includes('--dry-run');

const sha256 = (buffer) => createHash('sha256').update(buffer).digest('hex');

const lines = (await readFile(MANIFEST, 'utf8')).trim().split('\n');
const kept = [];
const changed = [];
const missing = [];

for (const line of lines) {
  const match = line.match(/^([a-f0-9]{64})\s+\*?(.+)$/);
  if (!match) continue;
  const [, expected, file] = match;
  let buffer;
  try {
    buffer = await readFile(path.join(SRC, file));
  } catch {
    missing.push(file);
    continue;
  }
  const actual = sha256(buffer);
  if (actual !== expected) changed.push(file);
  kept.push(`${actual}  ${file}`);
}

if (missing.length) {
  console.error(`reseal: ${missing.length} recorded file(s) no longer exist — not written`);
  for (const file of missing) console.error(`  missing ${file}`);
  process.exit(1);
}

if (!changed.length) {
  console.log(`reseal: ${kept.length} files already match`);
  process.exit(0);
}

console.log(`reseal: ${changed.length} of ${kept.length} files changed`);
for (const file of changed) console.log(`  ${file}`);

if (dryRun) {
  console.log('reseal: dry run — nothing written');
  process.exit(0);
}

await writeFile(MANIFEST, kept.join('\n') + '\n');
console.log('reseal: SHA256SUMS renewed');
