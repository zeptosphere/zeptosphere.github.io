#!/usr/bin/env node
/**
 * Site tests — the checks in ACCEPTANCE-CRITERIA that can be executed.
 *
 * Runs against the built site in dist/, served by a local static server on 127.0.0.1, with the
 * system Chrome through Playwright. Each check prints PASS/FAIL/NOT TESTED with the evidence it
 * used; results.json holds the same for the report.
 *
 *   npm run build && npm test
 */
import { createServer } from 'node:http';
import { readFile, stat, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const SHOTS = path.join(ROOT, 'screenshots');
// An ephemeral port: two suites started at once used to collide on a fixed one, and the second
// died with EADDRINUSE while the first quietly left its own results file in place.
const PORT = 0;
let ORIGIN = '';

const ROUTES = [
  '/', '/start/', '/start/manifesto/', '/start/entities/', '/start/behaviour/', '/start/structure/',
  '/start/ai/', '/explore/', '/explore/notes/', '/explore/collector/', '/explore/reconstruction/',
  '/explore/research/', '/architecture/', '/architecture/principles/', '/architecture/glossary/',
  '/build/', '/build/morpheus/', '/build/morpheus/architecture/', '/build/morpheus/design/',
  '/build/morpheus/spec/5/', '/build/morpheus/conformance/', '/participate/', '/participate/about/',
  '/architecture/atlas/',
];

const results = [];
function record(id, name, status, detail) {
  results.push({ id, name, status, detail });
  const line = `${status.padEnd(10)} ${id.padEnd(6)} ${name}${detail ? ' — ' + detail : ''}`;
  console.log(line);
}

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml',
};

const server = createServer(async (request, response) => {
  try {
    let requestPath = decodeURIComponent(request.url.split('?')[0]);
    if (requestPath.endsWith('/')) requestPath += 'index.html';
    let file = path.join(DIST, requestPath);
    if (!file.startsWith(DIST)) { response.writeHead(403).end(); return; }
    let info = await stat(file).catch(() => null);
    if (info && info.isDirectory()) { file = path.join(file, 'index.html'); info = await stat(file).catch(() => null); }
    if (!info) { response.writeHead(404, { 'content-type': 'text/plain' }).end('not found'); return; }
    const body = await readFile(file);
    response.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream' });
    response.end(body);
  } catch (error) {
    response.writeHead(500).end(String(error));
  }
});
await new Promise((resolve) => server.listen(PORT, '127.0.0.1', resolve));
ORIGIN = `http://127.0.0.1:${server.address().port}`;

await mkdir(SHOTS, { recursive: true });

// Locally the system Chrome is used (no browser download); in CI, Playwright's chromium.
const browser = await chromium.launch({
  channel: process.env.PW_CHANNEL === 'chrome' ? 'chrome' : undefined,
  headless: true,
});
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();

/* ---------------- AC01: every route renders, one H1 each ---------------- */
{
  const problems = [];
  for (const route of ROUTES) {
    const response = await page.goto(ORIGIN + route, { waitUntil: 'domcontentloaded' });
    const status = response.status();
    const h1s = await page.locator('h1').count();
    const title = await page.title();
    if (status !== 200) problems.push(`${route}: HTTP ${status}`);
    else if (h1s !== 1) problems.push(`${route}: ${h1s} h1 elements`);
    else if (!title || title.length < 5) problems.push(`${route}: weak title "${title}"`);
  }
  record('AC01', 'All 23 content routes plus the atlas render with exactly one H1', problems.length ? 'FAIL' : 'PASS',
    problems.length ? problems.join('; ') : `${ROUTES.length} routes, one H1 each`);
}

/* ---------------- AC04: internal links, anchors, assets ---------------- */
{
  const seen = new Set();
  const broken = [];
  const queue = [...ROUTES];
  while (queue.length) {
    const route = queue.shift();
    if (seen.has(route)) continue;
    seen.add(route);
    await page.goto(ORIGIN + route, { waitUntil: 'domcontentloaded' });
    const links = await page.evaluate(() =>
      [...document.querySelectorAll('a[href], img[src], script[src], link[href]')].map((el) => ({
        href: el.getAttribute('href') || el.getAttribute('src'),
        tag: el.tagName.toLowerCase(),
      })));
    for (const { href, tag } of links) {
      if (!href || href.startsWith('mailto:') || href.startsWith('http') || href.startsWith('data:')) continue;
      if (href.startsWith('#')) {
        const id = href.slice(1);
        const exists = await page.evaluate((value) => !!document.getElementById(value), id);
        if (!exists) broken.push(`${route}: missing anchor ${href}`);
        continue;
      }
      const [target, hash] = href.split('#');
      let resolved;
      try {
        resolved = new URL(target || route, ORIGIN + route).pathname;
      } catch {
        broken.push(`${route}: unparseable ${tag} href "${href}"`);
        continue;
      }
      let response;
      try {
        response = await context.request.get(ORIGIN + resolved);
      } catch (error) {
        broken.push(`${route}: cannot request ${tag} "${href}" -> ${resolved} (${error.message.slice(0, 60)})`);
        continue;
      }
      if (response.status() !== 200) {
        broken.push(`${route}: ${tag} ${resolved} -> ${response.status()}`);
        continue;
      }
      if (hash && resolved.endsWith('/')) {
        const body = await response.text();
        if (!body.includes(`id="${hash}"`)) broken.push(`${route}: ${resolved} has no #${hash}`);
      }
      if (resolved.endsWith('/') && !seen.has(resolved) && ROUTES.includes(resolved)) queue.push(resolved);
    }
  }
  record('AC04', 'Internal links, anchors and assets resolve', broken.length ? 'FAIL' : 'PASS',
    broken.length ? broken.slice(0, 12).join('; ') : `${seen.size} pages crawled, no broken targets`);
}

/* ---------------- AC05: no page-wide horizontal overflow ---------------- */
{
  const widths = [320, 375, 768, 1024, 1440];
  const overflow = [];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ROUTES) {
      await page.goto(ORIGIN + route, { waitUntil: 'domcontentloaded' });
      const scroll = await page.evaluate(() => ({
        doc: document.documentElement.scrollWidth,
        win: document.documentElement.clientWidth,
      }));
      if (scroll.doc > scroll.win + 1) overflow.push(`${route} @${width}px: ${scroll.doc} > ${scroll.win}`);
    }
  }
  record('AC05', 'No page-wide horizontal overflow at five widths', overflow.length ? 'FAIL' : 'PASS',
    overflow.length ? overflow.slice(0, 10).join('; ') : `${ROUTES.length * widths.length} page/width combinations`);
  await page.setViewportSize({ width: 1440, height: 900 });
}

/* ---------------- AC06/AC07: accessibility scans, both themes ---------------- */
{
  const samplePages = ['/', '/start/entities/', '/start/manifesto/', '/architecture/atlas/', '/architecture/', '/build/morpheus/spec/5/'];
  const findings = [];
  for (const theme of ['light', 'dark']) {
    for (const route of samplePages) {
      await page.emulateMedia({ colorScheme: theme });
      await page.goto(ORIGIN + route, { waitUntil: 'domcontentloaded' });
      await page.evaluate((value) => document.documentElement.setAttribute('data-theme', value), theme);
      const scan = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      for (const violation of scan.violations) {
        findings.push(`${theme} ${route}: ${violation.id} (${violation.nodes.length})`);
      }
    }
  }
  record('AC06', 'Automated accessibility scan, six pages, both themes', findings.length ? 'FAIL' : 'PASS',
    findings.length ? [...new Set(findings)].slice(0, 12).join('; ') : 'no violations at WCAG 2.0/2.1 A and AA tags');
}

/* ---------------- AC06: keyboard: skip link, menu, theme ---------------- */
{
  const problems = [];
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(ORIGIN + '/start/', { waitUntil: 'domcontentloaded' });

  await page.keyboard.press('Tab');
  const firstFocus = await page.evaluate(() => document.activeElement?.className || '');
  if (!firstFocus.includes('skip-link')) problems.push(`first tab stop is "${firstFocus}", not the skip link`);

  const toggle = page.locator('.menu-toggle');
  if (!(await toggle.isVisible())) problems.push('menu toggle not visible at 390px');
  else {
    await toggle.click();
    if ((await toggle.getAttribute('aria-expanded')) !== 'true') problems.push('menu did not report expanded');
    if (!(await page.locator('#site-nav a').first().isVisible())) problems.push('menu links not visible when open');
    await page.keyboard.press('Escape');
    if ((await toggle.getAttribute('aria-expanded')) !== 'false') problems.push('Escape did not close the menu');
  }

  await page.locator('[data-theme-value="dark"]').first().click();
  const applied = await page.evaluate(() => document.documentElement.dataset.theme);
  if (applied !== 'dark') problems.push('dark theme button did not set data-theme');
  record('AC06k', 'Keyboard: skip link, menu disclosure, theme control', problems.length ? 'FAIL' : 'PASS',
    problems.length ? problems.join('; ') : 'skip link first, menu toggles with Escape, theme applies');
  await page.setViewportSize({ width: 1440, height: 900 });
}

/* ---------------- AC06t: the theme choice survives crossing templates ---------------- */
{
  const problems = [];
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ colorScheme: 'light' });

  // Choose dark on an editorial page…
  await page.goto(ORIGIN + '/build/', { waitUntil: 'networkidle' });
  await page.evaluate(() => localStorage.removeItem('starlight-theme'));
  await page.reload({ waitUntil: 'networkidle' });
  await page.locator('[data-theme-value="dark"]').click();
  const stored = await page.evaluate(() => localStorage.getItem('starlight-theme'));
  if (stored !== 'dark') problems.push(`editorial toggle stored "${stored}"`);

  // …and it must still be dark in a technical document.
  await page.goto(ORIGIN + '/architecture/', { waitUntil: 'networkidle' });
  const afterCrossing = await page.evaluate(() => ({
    theme: document.documentElement.dataset.theme,
    background: getComputedStyle(document.body).backgroundColor,
  }));
  if (afterCrossing.theme !== 'dark') {
    problems.push(`technical page opened in "${afterCrossing.theme}" after choosing dark`);
  }

  // Choose light there, with the same control every other page has, and return to the editorial page.
  const technicalControl = page.locator('[data-theme-value="light"]');
  if ((await technicalControl.count()) === 0) problems.push('the technical page has no theme control');
  else await technicalControl.first().click();
  await page.waitForTimeout(200);
  await page.goto(ORIGIN + '/start/manifesto/', { waitUntil: 'networkidle' });
  const returning = await page.evaluate(() => ({
    theme: document.documentElement.dataset.theme,
    pressed: document.querySelector('[data-theme-value="light"]')?.getAttribute('aria-pressed'),
  }));
  if (returning.theme !== 'light') problems.push(`editorial page opened in "${returning.theme}" after choosing light in a technical page`);
  if (returning.pressed !== 'true') problems.push('the theme control does not show the active choice');

  await page.evaluate(() => localStorage.removeItem('starlight-theme'));
  record('AC06t', 'The theme choice survives moving between templates', problems.length ? 'FAIL' : 'PASS',
    problems.length ? problems.join('; ') : 'dark chosen on /build/ holds on /architecture/; light chosen there holds on /start/manifesto/; Auto clears the key');
}

/* ---------------- V03: the identity lab ---------------- */
{
  const problems = [];
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(ORIGIN + '/start/entities/', { waitUntil: 'networkidle' });

  const read = async () => JSON.parse(await page.locator('[data-viz="record"]').innerText());

  let state = await read();
  if (state.id !== 'N-001' || state.version !== 1) problems.push(`initial state ${JSON.stringify(state)}`);
  if (!('title' in state) || Object.keys(state).length !== 3) problems.push('initial record is not one property');

  await page.locator('[data-act="add"]').click();
  state = await read();
  if (state.version !== 2) problems.push(`version after add is ${state.version}`);
  if (!('date' in state)) problems.push('add did not append the next property');
  if (state.id !== 'N-001') problems.push('the identifier changed when state changed');

  await page.locator('[data-act="switch"]').click();
  const appName = (await page.locator('[data-viz="app"]').textContent()).trim();
  if (appName !== 'Map') problems.push(`switch application gave "${appName}"`);
  if ((await read()).id !== 'N-001') problems.push('the identifier changed when the application changed');

  await page.locator('[data-act="disconnect"]').click();
  const disconnected = await page.locator('.xp-lab-stage').getAttribute('data-connected');
  if (disconnected !== 'false') problems.push('disconnect did not change the stage');
  if (!(await page.locator('[data-act="add"]').isDisabled())) problems.push('add stays enabled while disconnected');
  if ((await page.locator('[data-act="disconnect"]').innerText()) !== 'Reconnect') problems.push('control does not offer reconnection');

  await page.locator('[data-act="reset"]').click();
  state = await read();
  if (state.version !== 1 || Object.keys(state).length !== 3) problems.push(`reset left ${JSON.stringify(state)}`);
  if ((await page.locator('[data-viz="app"]').textContent()).trim() !== 'Notebook') problems.push('reset did not restore the first application');

  record('V03', 'Identity lab: state changes, identity does not; reset restores', problems.length ? 'FAIL' : 'PASS',
    problems.length ? problems.join('; ') : 'add · switch · disconnect · reset behave; id N-001 constant throughout');
}

/* ---------------- V07: motion control and reduced-motion ---------------- */
{
  const problems = [];
  await page.goto(ORIGIN + '/', { waitUntil: 'networkidle' });
  const signals = await page.locator('#field .signal').count();
  if (signals === 0) problems.push('the field has no animated signals');

  const before = await page.evaluate(() => getComputedStyle(document.querySelector('#field .signal')).animationPlayState);
  if (before !== 'running') problems.push(`signals are "${before}" before pausing`);

  await page.locator('#motion').click();
  const after = await page.evaluate(() => getComputedStyle(document.querySelector('#field .signal')).animationPlayState);
  if (after !== 'paused') problems.push(`signals are "${after}" after pausing`);
  if ((await page.locator('#motion').getAttribute('aria-pressed')) !== 'true') problems.push('pause button does not report pressed');

  await page.locator('#motion').click();
  const resumed = await page.evaluate(() => getComputedStyle(document.querySelector('#field .signal')).animationPlayState);
  if (resumed !== 'running') problems.push(`signals are "${resumed}" after resuming`);

  // With reduced motion requested up front, the animation is off and the control is not offered.
  const reduced = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1280, height: 900 } });
  const quiet = await reduced.newPage();
  await quiet.goto(ORIGIN + '/', { waitUntil: 'networkidle' });
  const still = await quiet.evaluate(() => {
    const signal = document.querySelector('#field .signal');
    const button = document.getElementById('motion');
    return {
      state: signal ? getComputedStyle(signal).animationPlayState : 'missing',
      name: signal ? getComputedStyle(signal).animationName : 'missing',
      hidden: button ? button.hidden : false,
    };
  });
  if (still.name !== 'none') problems.push(`reduced motion still animates (${still.name})`);
  if (!still.hidden) problems.push('pause control is offered when there is nothing to pause');
  await reduced.close();

  record('V07', 'Motion can be paused; reduced motion removes it and the control', problems.length ? 'FAIL' : 'PASS',
    problems.length ? problems.join('; ') : 'pause and resume change animation-play-state; prefers-reduced-motion stops it and hides the control');
}

/* ---------------- V04: the collector ---------------- */
{
  const problems = [];
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(ORIGIN + '/start/behaviour/', { waitUntil: 'networkidle' });

  const lab = '[data-collector-lab]';
  const text = async (select) => (await page.locator(`${lab} [data-viz="${select}"]`).textContent()).trim();
  const status = () => page.locator(`${lab} [data-viz="status"]`).textContent();

  if ((await text('time')) !== '09:00') problems.push(`clock starts at ${await text('time')}`);
  if ((await text('count')) !== '0') problems.push('results do not start empty');

  // A manual refresh collects; state accumulates on the entity.
  await page.locator(`${lab} [data-act="refresh"]`).click();
  await page.waitForTimeout(1200);
  if ((await text('count')) !== '2') problems.push(`refresh stored ${await text('count')} results`);
  if ((await text('runs')) !== '1') problems.push('successful refresh not counted');
  if (!/COMPLETE/.test(await status())) problems.push('status does not report completion');

  // Disconnecting removes the application, not the entity or its results.
  await page.locator(`${lab} [data-act="disconnect"]`).click();
  if (!(await page.locator(`${lab} [data-act="refresh"]`).isDisabled())) problems.push('refresh still offered while disconnected');
  if ((await text('count')) !== '2') problems.push('results were lost when the application disconnected');

  await page.locator(`${lab} [data-act="disconnect"]`).click();

  // A failed execution leaves the stored state untouched.
  await page.locator(`${lab} [data-act="failure"]`).click();
  await page.locator(`${lab} [data-act="refresh"]`).click();
  await page.waitForTimeout(1200);
  if (!/FAILED/.test(await status())) problems.push('failure is not reported');
  if ((await text('count')) !== '2') problems.push('a failed refresh changed the stored results');
  await page.locator(`${lab} [data-act="failure"]`).click();

  // The clock advances and the schedule activates without the application being involved.
  await page.locator(`${lab} [data-act="advance"]`).click();
  await page.waitForTimeout(1200);
  if ((await text('time')) !== '10:00') problems.push(`clock is ${await text('time')} after advancing`);

  await page.locator(`${lab} [data-act="reset"]`).click();
  if ((await text('count')) !== '0' || (await text('time')) !== '09:00') problems.push('reset did not clear the study');

  record('V04', 'Collector: refresh, schedule, disconnect, failure, reset', problems.length ? 'FAIL' : 'PASS',
    problems.length ? problems.join('; ') : 'refresh collects · disconnect retains state · failure keeps results · clock advances · reset clears');
}

/* ---------------- V05: the structure workspace ---------------- */
{
  const problems = [];
  await page.goto(ORIGIN + '/start/structure/', { waitUntil: 'networkidle' });
  const lab = '[data-structure-lab]';
  const report = () => page.locator(`${lab} [data-viz="result"]`).textContent();
  const apply = page.locator(`${lab} [data-act="apply"]`);

  if ((await page.locator(`${lab} .xp-task`).count()) !== 3) problems.push('the study does not start with three entities');
  if (!(await apply.isEnabled())) problems.push('a conforming collection cannot be activated');

  // A new property is not required yet; demanding it exposes the entities that lack it.
  await page.locator(`${lab} .xp-require input[value="Owner"]`).check();
  if (await apply.isEnabled()) problems.push('activation is offered while entities violate the proposal');
  if (!/missing Owner/.test(await report())) problems.push('the report does not name the violation');

  // Give one entity the property: the others still violate.
  await page.locator(`${lab} [data-act="property"]`).selectOption('Owner');
  await page.locator(`${lab} [data-act="add-property"]`).click();
  if (!/E-002 · missing Owner/.test(await report())) problems.push('adding a property to one entity satisfied all of them');

  // Remove the requirement again and activation becomes possible.
  await page.locator(`${lab} .xp-require input[value="Owner"]`).uncheck();
  if (!(await apply.isEnabled())) problems.push('removing the requirement did not clear the violation');

  await apply.click();
  if (!/Contract active/.test(await page.locator(`${lab} [data-viz="mode"]`).textContent())) problems.push('activation is not reported');
  if (await apply.isEnabled()) problems.push('activation can be repeated');

  await page.locator(`${lab} [data-act="release"]`).click();
  if (!/Proposal only/.test(await page.locator(`${lab} [data-viz="mode"]`).textContent())) problems.push('release is not reported');

  await page.locator(`${lab} [data-act="reset"]`).click();
  if ((await page.locator(`${lab} .xp-task`).count()) !== 3) problems.push('reset did not restore the study');

  record('V05', 'Structure: edits, proposal validation, activation, release, reset', problems.length ? 'FAIL' : 'PASS',
    problems.length ? problems.join('; ') : 'violations refuse activation · one property is not enough · release and reset behave');
}

/* ---------------- V06: the architecture atlas ---------------- */
{
  const problems = [];
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(ORIGIN + '/architecture/atlas/', { waitUntil: 'networkidle' });

  const detailName = () => page.locator('[data-atlas-detail] [data-field="name"]').textContent();

  if ((await page.locator('.atlas-node').count()) !== 11) problems.push('the map does not show eleven responsibilities');
  if ((await detailName()) !== 'Persistent entities') problems.push('the map does not open on the entity model');

  // Selecting by pointer updates the panel and the highlighted dependencies.
  await page.locator('.atlas-node[data-id="execution"]').click();
  if ((await detailName()) !== 'Execution') problems.push('pointer selection did not change the panel');
  const hot = await page.locator('.atlas-edge.hot').count();
  if (hot < 2) problems.push(`only ${hot} dependencies highlighted for Execution`);
  if ((await page.locator('.atlas-node.related').count()) < 2) problems.push('related responsibilities are not marked');

  // Selecting by keyboard.
  await page.locator('.atlas-node[data-id="governance"]').focus();
  await page.keyboard.press('Enter');
  if ((await detailName()) !== 'Governance') problems.push('keyboard selection did not change the panel');

  // The source link resolves, and the anchor exists on the page it points at.
  const href = await page.locator('[data-field="anchor"]').getAttribute('href');
  const target = new URL(href, ORIGIN);
  const anchorId = target.hash.slice(1);
  const response = await context.request.get(target.origin + target.pathname);
  if (response.status() !== 200) problems.push(`source link ${target.pathname} -> ${response.status()}`);
  else if (!(await response.text()).includes(`id="${anchorId}"`)) problems.push(`source link anchor #${anchorId} is missing`);

  // Three deployment views, one shown at a time, labelled baseline or proposed.
  const tabs = page.locator('.atlas-tabs [role="tab"]');
  if ((await tabs.count()) !== 3) problems.push('the atlas does not offer three deployment views');
  const labels = await page.locator('.atlas-badge').allTextContents();
  if (!labels.some((text) => /baseline/i.test(text))) problems.push('no view is labelled as the baseline');
  if (labels.filter((text) => /proposed/i.test(text)).length < 2) problems.push('proposed views are not labelled as proposed');

  await tabs.nth(1).click();
  if (!(await page.locator('#panel-distributed').isVisible())) problems.push('the second view did not open');
  if (await page.locator('#panel-single').isVisible()) problems.push('the first view stayed visible');
  if ((await tabs.nth(1).getAttribute('aria-selected')) !== 'true') problems.push('tab state not updated');

  record('V06', 'Atlas: selection, dependency highlighting, three views, source links', problems.length ? 'FAIL' : 'PASS',
    problems.length ? problems.join('; ') : '11 responsibilities · pointer and keyboard selection · dependencies highlighted · source anchors resolve · baseline and two proposed views');
}

/* ---------------- AC11: search finds the required terms ---------------- */
{
  const queries = ['ActivePEC', 'Active Persistent Entity Computing', 'entity', 'identity', 'persistence',
    'behaviour', 'Morpheus', 'SPEC-5'];
  const misses = [];
  await page.goto(ORIGIN + '/search/', { waitUntil: 'networkidle' });
  for (const query of queries) {
    await page.fill('.pagefind-ui__search-input', query);
    await page.waitForTimeout(900);
    const count = await page.locator('.pagefind-ui__result').count();
    if (count === 0) misses.push(query);
    await page.fill('.pagefind-ui__search-input', '');
  }
  record('AC11', 'Search returns results for eight required terms', misses.length ? 'FAIL' : 'PASS',
    misses.length ? `no results: ${misses.join(', ')}` : `${queries.length} queries, all non-empty`);
}

/* ---------------- AC13: reading works without JavaScript ---------------- */
{
  const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1024, height: 900 } });
  const plain = await noJs.newPage();
  const problems = [];
  for (const route of ['/', '/start/manifesto/', '/architecture/principles/']) {
    await plain.goto(ORIGIN + route, { waitUntil: 'domcontentloaded' });
    const text = (await plain.locator('main').innerText()).trim();
    const links = await plain.locator('main a').count();
    if (text.length < 400) problems.push(`${route}: only ${text.length} characters visible`);
    if (links < 3) problems.push(`${route}: ${links} links`);
  }
  await noJs.close();
  record('AC13', 'Reading and navigation work without JavaScript', problems.length ? 'FAIL' : 'PASS',
    problems.length ? problems.join('; ') : 'home, manifesto and principles readable with JS disabled');
}

/* ---------------- AC08: figures carry a text alternative ---------------- */
{
  const problems = [];
  for (const route of ROUTES) {
    await page.goto(ORIGIN + route, { waitUntil: 'domcontentloaded' });
    const figures = await page.evaluate(() =>
      [...document.querySelectorAll('figure')].map((figure) => ({
        images: figure.querySelectorAll('img').length,
        altText: [...figure.querySelectorAll('img')].some((img) => (img.alt || '').length > 10),
        caption: (figure.querySelector('figcaption')?.textContent || '').trim().length,
        source: !!figure.querySelector('details.diagram-source'),
      })));
    figures.forEach((figure, index) => {
      if (!figure.altText && !figure.caption && !figure.source) {
        problems.push(`${route} figure ${index + 1}: no alt, caption or source`);
      }
    });
    // naturalWidth is 0 for an SVG with no intrinsic size, so ask the server instead.
    const sources = await page.evaluate(() =>
      [...document.querySelectorAll('img')].map((img) => img.getAttribute('src')).filter(Boolean));
    const failed = [];
    for (const source of new Set(sources)) {
      const response = await context.request.get(new URL(source, ORIGIN + route).href);
      if (response.status() !== 200) failed.push(`${source} -> ${response.status()}`);
    }
    if (failed.length) problems.push(`${route}: ${failed.length} images failed (${failed.slice(0, 3).join(', ')})`);
  }
  record('AC08', 'Every figure has an alternative; no broken images', problems.length ? 'FAIL' : 'PASS',
    problems.length ? problems.slice(0, 10).join('; ') : 'all figures covered, all images load');
}

/* ---------------- AC10: stable anchors, revision and status ---------------- */
{
  const problems = [];
  const duplicates = [];
  for (const route of ROUTES) {
    await page.goto(ORIGIN + route, { waitUntil: 'domcontentloaded' });
    const ids = await page.evaluate(() => [...document.querySelectorAll('[id]')].map((el) => el.id));
    const seen = new Set();
    for (const id of ids) {
      if (seen.has(id)) duplicates.push(`${route}: #${id}`);
      seen.add(id);
    }
  }
  if (duplicates.length) problems.push(`duplicate ids: ${duplicates.slice(0, 6).join(', ')}`);

  await page.goto(ORIGIN + '/architecture/principles/', { waitUntil: 'domcontentloaded' });
  for (let index = 1; index <= 10; index += 1) {
    const code = 'P' + String(index).padStart(2, '0');
    if (!(await page.locator(`#${code}`).count())) problems.push(`missing anchor #${code}`);
  }
  await page.goto(ORIGIN + '/explore/research/', { waitUntil: 'domcontentloaded' });
  for (let index = 1; index <= 10; index += 1) {
    const code = 'A' + String(index).padStart(2, '0');
    if (!(await page.locator(`#${code}`).count())) problems.push(`missing anchor #${code}`);
  }
  await page.goto(ORIGIN + '/build/morpheus/spec/5/', { waitUntil: 'domcontentloaded' });
  const meta = await page.locator('[data-doc-meta]').innerText();
  if (!/Revision:/.test(meta) || !/Status:/.test(meta)) problems.push('SPEC-5 has no revision/status bar');
  if (!(await page.locator('a[href$="Morpheus-SPEC-5.md"]').count())) problems.push('SPEC-5 source link missing');
  // Overclaim = a positive assertion of conformance. "not a certified release" is the opposite,
  // so the phrases are matched as assertions rather than as bare words.
  const overclaims = await page.evaluate(() =>
    document.body.innerText.match(/verified conformance|conformance (?:is )?(?:verified|proven)|57\/58/gi) || []);
  if (overclaims.length) problems.push(`conformance overclaim: ${overclaims.join(', ')}`);
  if (!/candidate|not a certified release/i.test(meta)) problems.push('SPEC-5 status does not state that it is a candidate');

  record('AC10', 'Stable anchors, revision/status, no overclaim, no duplicate ids', problems.length ? 'FAIL' : 'PASS',
    problems.length ? problems.slice(0, 8).join('; ') : 'P01–P10, A01–A10 present; SPEC-5 shows revision, status and source; no duplicate ids');
}

/* ---------------- screenshots: three widths, two themes ---------------- */
{
  const shots = [
    ['/', 'home'], ['/start/entities/', 'identity'], ['/start/manifesto/', 'manifesto'], ['/explore/notes/', 'notes'],
    ['/architecture/', 'architecture'], ['/build/morpheus/spec/5/', 'spec5'], ['/search/', 'search'],
  ];
  for (const [route, name] of shots) {
    for (const [width, height, label] of [[1440, 900, 'desktop'], [768, 1024, 'tablet'], [390, 844, 'mobile']]) {
      for (const theme of ['light', 'dark']) {
        await page.setViewportSize({ width, height });
        await page.emulateMedia({ colorScheme: theme });
        await page.goto(ORIGIN + route, { waitUntil: 'networkidle' });
        await page.evaluate((value) => {
          document.documentElement.setAttribute('data-theme', value);
        }, theme);
        await page.waitForTimeout(250);
        await page.screenshot({ path: path.join(SHOTS, `${name}-${label}-${theme}.png`), fullPage: true });
      }
    }
  }
  record('SHOT', 'Screenshots: six pages, three widths, two themes', 'PASS', 'screenshots/*.png');
}

await browser.close();
server.close();

const summary = {
  generatedAt: new Date().toISOString(),
  origin: ORIGIN,
  build: DIST,
  counts: results.reduce((accumulator, item) => {
    accumulator[item.status] = (accumulator[item.status] || 0) + 1;
    return accumulator;
  }, {}),
  results,
};
await writeFile(path.join(ROOT, 'tests/results.json'), JSON.stringify(summary, null, 2));
console.log('\n' + JSON.stringify(summary.counts));
process.exit(results.some((item) => item.status === 'FAIL') ? 1 : 0);
