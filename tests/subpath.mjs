#!/usr/bin/env node
/**
 * The GitHub project-page build: same sources, served under a subpath.
 *
 * A project page lives at https://<user>.github.io/<repo>/, so every internal URL must carry the
 * base. This checks the built tree as it would be served: request every route under the prefix,
 * and fail on any internal href or src that would escape it.
 *
 *   SITE_BASE=/ActivePEC OUT_DIR=dist-sub npm run build
 *   node tests/subpath.mjs
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const BASE = process.env.SITE_BASE || '/ActivePEC';
const DIST = path.resolve(process.env.OUT_DIR || 'dist-sub');
const PORT = 4506;
const ORIGIN = `http://127.0.0.1:${PORT}`;

const ROUTES = ['/', '/start/', '/start/manifesto/', '/start/entities/', '/start/behaviour/',
  '/start/structure/', '/start/ai/', '/explore/', '/explore/notes/', '/explore/collector/',
  '/explore/reconstruction/', '/explore/research/', '/architecture/', '/architecture/principles/',
  '/architecture/glossary/', '/build/', '/build/morpheus/', '/build/morpheus/architecture/',
  '/build/morpheus/design/', '/build/morpheus/spec/5/', '/build/morpheus/conformance/',
  '/participate/', '/participate/about/', '/architecture/atlas/', '/search/'];

const server = createServer(async (request, response) => {
  const requestPath = decodeURIComponent(request.url.split('?')[0]);
  if (!requestPath.startsWith(BASE)) {
    response.writeHead(404, { 'content-type': 'text/plain' }).end('outside the base');
    return;
  }
  let file = path.join(DIST, requestPath.slice(BASE.length) || '/');
  if (file.endsWith('/')) file += 'index.html';
  const info = await stat(file).catch(() => null);
  if (!info) { response.writeHead(404).end('not found'); return; }
  const ext = path.extname(file);
  const type = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
    '.svg': 'image/svg+xml', '.json': 'application/json', '.md': 'text/markdown' }[ext] || 'application/octet-stream';
  response.writeHead(200, { 'content-type': type }).end(await readFile(file));
});
await new Promise((resolve) => server.listen(PORT, '127.0.0.1', resolve));

const problems = [];
for (const route of ROUTES) {
  const url = ORIGIN + BASE + route;
  const response = await fetch(url);
  if (response.status !== 200) {
    problems.push(`${route}: HTTP ${response.status} under ${BASE}`);
    continue;
  }
  const html = await response.text();
  const references = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((match) => match[1]);
  for (const reference of references) {
    if (!reference.startsWith('/')) continue;           // relative: fine
    if (reference.startsWith('//')) continue;           // protocol-relative: external
    if (!reference.startsWith(BASE + '/') && reference !== BASE) {
      problems.push(`${route}: "${reference}" escapes the base`);
    }
  }
  // assets must exist under the prefix too
  const asset = html.match(/(?:href|src)="(\/ActivePEC\/_astro\/[^"]+)"/);
  if (asset) {
    const assetResponse = await fetch(ORIGIN + asset[1]);
    if (assetResponse.status !== 200) problems.push(`${route}: asset ${asset[1]} -> ${assetResponse.status}`);
  }
}

server.close();
if (problems.length) {
  console.log('FAIL subpath build');
  for (const problem of [...new Set(problems)].slice(0, 15)) console.log('  ' + problem);
  process.exit(1);
}
console.log(`PASS subpath build — ${ROUTES.length} routes under ${BASE}, no internal URL escapes the base`);
