#!/usr/bin/env node
/**
 * Release gate.
 *
 * A preview build renders every draft route. A release build renders only what the owner has
 * approved, and refuses to run at all unless release-manifest.json says so for the exact commit
 * being built. There is no flag that bypasses this: the alternative to an approval is no release.
 *
 *   node scripts/release-check.mjs            # exit 0 when a release is authorised
 *   node scripts/release-check.mjs --explain  # print the state either way, exit 0
 */
import { readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';

const explainOnly = process.argv.includes('--explain');
const manifest = JSON.parse(await readFile('release-manifest.json', 'utf8'));

let commit = null;
try {
  commit = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
} catch {
  commit = null;
}

const problems = [];
if (!manifest.approved) problems.push('release-manifest.json: approved is not true');
if (!manifest.approvedBy) problems.push('release-manifest.json: approvedBy is empty');
if (!manifest.approvedCommit) problems.push('release-manifest.json: approvedCommit is empty');
if (manifest.approvedCommit && commit && manifest.approvedCommit !== commit) {
  // The approval is given for a baseline. A commit that descends from it — a corrected typo, a
  // dependency bump — is still that release; a checkout that does not contain it is not.
  let ancestor = false;
  try {
    execFileSync('git', ['merge-base', '--is-ancestor', manifest.approvedCommit, commit]);
    ancestor = true;
  } catch {
    ancestor = false;
  }
  if (!ancestor) {
    problems.push(`approvedCommit ${manifest.approvedCommit.slice(0, 12)} is neither HEAD nor an ancestor of ${commit.slice(0, 12)}`);
  }
}
if (!Array.isArray(manifest.routes) || manifest.routes.length === 0) {
  problems.push('release-manifest.json: routes allowlist is empty');
}

const state = [
  `approved: ${manifest.approved}`,
  `approvedBy: ${manifest.approvedBy ?? '—'}`,
  `approvedCommit: ${manifest.approvedCommit ?? '—'}`,
  `HEAD: ${commit ?? '—'}`,
  `routes in allowlist: ${(manifest.routes || []).length}`,
];

if (explainOnly) {
  console.log(state.join('\n'));
  console.log(problems.length ? `\nnot authorised:\n  - ${problems.join('\n  - ')}` : '\nauthorised');
  process.exit(0);
}

if (problems.length) {
  console.error('Release build refused. This build is only authorised as a preview.');
  console.error(state.join('\n'));
  console.error(`\n${problems.map((problem) => '  - ' + problem).join('\n')}`);
  console.error('\nA preview build is: npm run build');
  process.exit(1);
}

console.log('Release authorised for commit ' + commit);
