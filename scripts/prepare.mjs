#!/usr/bin/env node
/**
 * Prepare the publication tree from the approved construction package.
 *
 * The package in content-source/ is never edited. Every page file under src/pages and
 * src/content/docs is generated from it, so a route cannot drift from its source: delete the
 * generated files, run this again, and they are rebuilt from bytes whose hashes were checked
 * first.
 *
 *   node scripts/prepare.mjs
 */
import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const SRC = path.join(ROOT, 'content-source');

/** Routes rendered by Starlight (technical reading). Everything else is editorial. */
const TECHNICAL = new Set([
  '/architecture/principles/',
  '/architecture/glossary/',
  '/build/morpheus/architecture/',
  '/build/morpheus/design/',
  '/build/morpheus/spec/5/',
]);

/** Editorial section, ordering and onward reading. Labels come from WEBSITE-BRIEF §4. */
const EDITORIAL = {
  '/architecture/': { section: 'Architecture', order: 0 },
  '/start/': { section: 'Start here', order: 0 },
  '/start/manifesto/': { section: 'Start here', order: 1 },
  '/build/': {
    layout: 'src/layouts/Experience.astro',
    experience: 'chapters',
    chapterLabel: 'Build',
    eyebrow: 'Build / from principles to working technology',
    heroNote: 'An entry point for implementers: what to build, and how it will be judged.',
    art: false,
  },
  '/start/behaviour/': {
    layout: 'src/layouts/ExperienceLab.astro',
    experience: 'chapters',
    chapterLabel: 'Behaviour',
    eyebrow: 'Start here / 03 — Behaviour',
    heroNote: 'A 5-minute exploration of capability without an application.',
    art: 'capability',
    takeLead: true,
  },
  '/start/structure/': {
    layout: 'src/layouts/ExperienceLab.astro',
    experience: 'chapters',
    chapterLabel: 'Structure',
    eyebrow: 'Start here / 04 — Structure',
    heroNote: 'A 5-minute exploration of structure discovered through use.',
    art: 'structure',
    takeLead: true,
  },
  '/start/journey/': { section: 'Start here', order: 2 },
  '/start/active-entities/': { section: 'Start here', order: 3 },
  '/start/ambition/': { section: 'Start here', order: 3.5 },
  '/start/entities/': { section: 'Start here', order: 4 },
  '/start/behaviour/': { section: 'Start here', order: 5 },
  '/start/structure/': { section: 'Start here', order: 6 },
  '/start/positioning/': {
    layout: 'src/layouts/Experience.astro', experience: 'chapters', chapterLabel: 'Positioning',
    eyebrow: 'Start here / positioning',
    heroNote: 'Why the initiative exists, what it claims and what it does not: the proposition, the scope and the comparisons.',
    art: false,
  },
  '/start/positioning/': { section: 'Start here', order: 1.5 },
  '/start/ai/': { section: 'Start here', order: 7 },
  '/explore/': { section: 'Explore', order: 0 },
  '/explore/principles/': { section: 'Explore', order: 1 },
  '/explore/entities/': { section: 'Explore', order: 2 },
  '/explore/space/': { section: 'Explore', order: 3 },
  '/explore/governance/': { section: 'Explore', order: 4 },
  '/explore/intelligence/': { section: 'Explore', order: 5 },
  '/explore/possibilities/': { section: 'Explore', order: 6 },
  // Published case studies, still linked from Build and Participate, but no longer part of the
  // Explore reading sequence.
  '/explore/notes/': { section: 'Case studies', order: 0 },
  '/explore/collector/': { section: 'Case studies', order: 1 },
  '/explore/reconstruction/': { section: 'Case studies', order: 2 },
  '/explore/research/': { section: 'Case studies', order: 3 },
  '/build/': { section: 'Build', order: 0 },
  '/build/morpheus/': { section: 'Build', order: 1 },
  '/build/morpheus/conformance/': { section: 'Build', order: 2 },
  '/participate/': { section: 'Participate', order: 0 },
  '/participate/about/': { section: 'Participate', order: 1 },
  '/participate/origins/': { section: 'Participate', order: 2 },
};

/** Section and order of each document, and its publication status. */
const TECHNICAL_META = {
  '/architecture/': {
    label: 'System architecture', order: 1, source: 'foundations/ActivePEC-ARCHITECTURE.md',
    status: 'Proposed logical architecture', revision: 'Draft 0.1 · 9 December 2026',
    description: 'The logical model of a persistent entity environment: entities, identity, state, participants and authority.',
  },
  '/architecture/principles/': {
    label: 'Principles', order: 2, source: 'foundations/PRINCIPLES.md',
    status: 'Proposed architectural principles', revision: 'Draft 0.1 · 9 December 2026',
    description: 'Ten principles, P01–P10, from persistent identity to the limits of authority.',
  },
  '/architecture/glossary/': {
    label: 'Glossary', order: 3, source: 'foundations/GLOSSARY.md',
    status: 'Proposed canonical vocabulary', revision: 'Draft 0.1 · 9 December 2026',
    description: 'Canonical vocabulary: entity, object, state, behaviour, participant, entity space.',
  },
  '/build/morpheus/architecture/': {
    label: 'Component architecture', order: 5, source: 'technical/morpheus/ARCHITECTURE.md',
    status: 'Explanatory, non-normative', revision: '8 December 2026',
    description: 'How the Morpheus server is organized, and which responsibilities it accepts.',
  },
  '/build/morpheus/design/': {
    label: 'Functional design', order: 6, source: 'technical/morpheus/DESIGN.md',
    status: 'Explanatory, non-normative', revision: '8 December 2026',
    description: 'Operations, event sequences and dependencies of the Morpheus server.',
  },
  '/build/morpheus/spec/5/': {
    label: 'SPEC-5', order: 7, source: 'technical/morpheus/Morpheus-SPEC-5.md',
    status: 'Candidate contract, not a certified release', revision: 'Baseline 8 December 2026',
    description: 'Morpheus SPEC-5: the server-only reconstruction contract, preserved verbatim.',
  },
};

/** The eyebrow each document carries, in the publication's own voice. */
const EYEBROWS = {
  '/architecture/': 'Architecture / the system',
  '/architecture/principles/': 'Architecture / principles',
  '/architecture/glossary/': 'Architecture / glossary',
  '/build/morpheus/architecture/': 'Build / Morpheus / component architecture',
  '/build/morpheus/design/': 'Build / Morpheus / functional design',
  '/build/morpheus/spec/5/': 'Build / Morpheus / specification',
};

/** Reading sequence per section, as the brief's editorial order. */
const SEQUENCE = {
  Architecture: ['/architecture/'],
  'Start here': ['/start/', '/start/manifesto/', '/start/journey/', '/start/positioning/', '/start/active-entities/', '/start/ambition/',
                 '/start/entities/', '/start/behaviour/', '/start/structure/', '/start/ai/'],
  Explore: ['/explore/', '/explore/principles/', '/explore/entities/', '/explore/space/',
            '/explore/governance/', '/explore/intelligence/', '/explore/possibilities/'],
  Build: ['/build/', '/build/morpheus/', '/build/morpheus/conformance/'],
  Participate: ['/participate/', '/participate/about/', '/participate/origins/'],
  // Published case studies: quoted from Build and Participate, outside the Explore sequence.
  'Case studies': ['/explore/notes/', '/explore/collector/', '/explore/reconstruction/', '/explore/research/'],
};


/**
 * Routes with a designed experience of their own. Everything not listed here still uses the
 * editorial layout; stage 6 migrates the rest. The registry lives here, outside the generated
 * trees, so a clean build cannot remove it.
 */
const EXPERIENCE = {
  '/architecture/': {
    layout: 'src/layouts/Experience.astro', experience: 'chapters', chapterLabel: 'Architecture',
    eyebrow: 'Architecture / the system',
    heroNote: 'The logical environment: entities, participants, execution and authority. Proposed architecture, draft 0.1.',
    art: false,
  },
  // ---- landing pages: a statement and a contents column, no drawing ----
  '/start/': {
    layout: 'src/layouts/Experience.astro', experience: 'chapters', chapterLabel: 'Start here',
    eyebrow: 'Start here / the reading sequence',
    heroNote: 'Five essays, in order, or begin with the question that interests you.',
    art: false,
  },
  '/explore/': {
    layout: 'src/layouts/Experience.astro', experience: 'chapters', chapterLabel: 'Explore',
    eyebrow: 'Explore / six chapters',
    heroNote: 'The ideas developed without the implementation: principles, entities, spaces, authority, intelligence, possibilities.',
    art: false,
  },
  '/explore/principles/': {
    layout: 'src/layouts/Experience.astro', experience: 'chapters', chapterLabel: 'Principles',
    eyebrow: 'Explore / 01 — the principles',
    art: false,
  },
  '/explore/entities/': {
    layout: 'src/layouts/Experience.astro', experience: 'chapters', chapterLabel: 'Entities',
    eyebrow: 'Explore / 02 — active persistent entities',
    art: false,
  },
  '/explore/space/': {
    layout: 'src/layouts/Experience.astro', experience: 'chapters', chapterLabel: 'The entity space',
    eyebrow: 'Explore / 03 — the entity space',
    art: false,
  },
  '/explore/governance/': {
    layout: 'src/layouts/Experience.astro', experience: 'chapters', chapterLabel: 'Governance',
    eyebrow: 'Explore / 04 — shared authority',
    art: false,
  },
  '/explore/intelligence/': {
    layout: 'src/layouts/Experience.astro', experience: 'chapters', chapterLabel: 'Intelligence',
    eyebrow: 'Explore / 05 — intelligence in the space',
    art: false,
  },
  '/explore/possibilities/': {
    layout: 'src/layouts/Experience.astro', experience: 'chapters', chapterLabel: 'Possibilities',
    eyebrow: 'Explore / 06 — the possibilities',
    art: false,
  },
  '/participate/': {
    layout: 'src/layouts/Experience.astro', experience: 'chapters', chapterLabel: 'Participate',
    eyebrow: 'Participate / ways in',
    heroNote: 'No contribution channel is established yet; this describes how participation is intended to work.',
    art: false,
  },
  '/participate/origins/': {
    layout: 'src/layouts/Experience.astro', experience: 'chapters', chapterLabel: 'Origins',
    eyebrow: 'Participate / origins',
    art: false,
  },
  '/participate/about/': {
    layout: 'src/layouts/Experience.astro', experience: 'chapters', chapterLabel: 'About',
    eyebrow: 'Participate / about',
    heroNote: 'Origins, scope, status and the questions governance still has to answer.',
    art: false,
  },
  '/build/': {
    layout: 'src/layouts/Experience.astro', experience: 'chapters', chapterLabel: 'Build',
    eyebrow: 'Build / from principles to working technology',
    heroNote: 'An entry point for implementers: what to build, and how it will be judged.',
    art: false,
  },
  '/build/morpheus/': {
    layout: 'src/layouts/Experience.astro', experience: 'chapters', chapterLabel: 'Morpheus',
    eyebrow: 'Build / Morpheus',
    heroNote: 'An experimental entity server, and one realization of these ideas rather than a standard.',
    art: false,
  },
  '/build/morpheus/conformance/': {
    layout: 'src/layouts/Experience.astro', experience: 'chapters', chapterLabel: 'Conformance',
    eyebrow: 'Build / conformance',
    heroNote: 'What a reconstruction is judged against, and what that judgement does not establish.',
    art: false,
  },

  // ---- essays: a drawing, and the article in numbered chapters ----
  '/start/manifesto/': {
    layout: 'src/layouts/Experience.astro', experience: 'chapters', chapterLabel: 'Manifesto',
    eyebrow: 'Start here / 01 — The manifesto',
    heroNote: 'The anchor essay: why begin with entities rather than applications.',
    art: 'space',
  },
  '/start/positioning/': {
    layout: 'src/layouts/Experience.astro', experience: 'chapters', chapterLabel: 'Positioning',
    eyebrow: 'Start here / positioning',
    heroNote: 'Why the initiative exists, what it claims and what it does not: the proposition, the scope and the comparisons.',
    art: false,
  },
  '/start/ai/': {
    layout: 'src/layouts/Experience.astro', experience: 'chapters', chapterLabel: 'Intelligence',
    eyebrow: 'Start here / 05 — Artificial intelligence',
    heroNote: 'What an intelligent participant can leave behind when the session ends.',
    art: 'capability', takeLead: true,
  },
  '/explore/notes/': {
    layout: 'src/layouts/Experience.astro', experience: 'chapters', chapterLabel: 'Note',
    eyebrow: 'Explore / 01 — A note beyond its application',
    heroNote: 'An annotated record: what was observed, and what it does not establish.',
    art: 'identity', takeLead: true,
  },
  '/explore/collector/': {
    layout: 'src/layouts/Experience.astro', experience: 'chapters', chapterLabel: 'Collector',
    eyebrow: 'Explore / 02 — An entity that keeps looking',
    heroNote: 'An annotated record: behaviour that outlives the application that started it.',
    art: 'capability', takeLead: true,
  },
  '/explore/reconstruction/': {
    layout: 'src/layouts/Experience.astro', experience: 'chapters', chapterLabel: 'Reconstruction',
    eyebrow: 'Explore / 03 — Software that can be reconstructed',
    heroNote: 'An annotated record: a contract precise enough for a second implementation.',
    art: 'structure', takeLead: true,
  },
  '/explore/research/': {
    layout: 'src/layouts/Experience.astro', experience: 'chapters', chapterLabel: 'Research',
    eyebrow: 'Explore / research questions',
    heroNote: 'Ten open questions, A01–A10, each with the investigation it proposes.',
    art: 'structure',
  },

  // ---- the interactive studies ----
  '/start/entities/': {
    layout: 'src/layouts/ExperienceIdentity.astro', experience: 'chapters', chapterLabel: 'Identity',
    eyebrow: 'Start here / 02 — Identity',
    heroNote: 'A 4-minute exploration of persistent identity.',
    art: 'identity', takeLead: true,
  },
  '/start/ambition/': {
    layout: 'src/layouts/Experience.astro', experience: 'chapters', chapterLabel: 'The ambition',
    eyebrow: 'Start here / the ambition',
    art: false,
  },
  '/start/active-entities/': {
    layout: 'src/layouts/Experience.astro', experience: 'chapters', chapterLabel: 'The proposition',
    eyebrow: 'Start here / the proposition',
    art: false,
  },
  '/start/journey/': {
    layout: 'src/layouts/Experience.astro', experience: 'chapters', chapterLabel: 'The argument',
    eyebrow: 'Start here / the argument for a different starting point',
    art: false,
  },
  '/start/behaviour/': {
    layout: 'src/layouts/ExperienceLab.astro', experience: 'chapters', chapterLabel: 'Behaviour',
    eyebrow: 'Start here / 03 — Behaviour',
    heroNote: 'A 5-minute exploration of capability without an application.',
    art: 'capability', takeLead: true,
  },
  '/start/structure/': {
    layout: 'src/layouts/ExperienceLab.astro', experience: 'chapters', chapterLabel: 'Structure',
    eyebrow: 'Start here / 04 — Structure',
    heroNote: 'A 5-minute exploration of structure discovered through use.',
    art: 'structure', takeLead: true,
  },
};

/**
 * The prototype puts the opening question in the hero. It is the first paragraph of the source and
 * is lifted out of the body rather than written twice; if the source does not start with an italic
 * question, nothing is lifted and the hero simply has no lead.
 */
function takeLead(body) {
  const match = body.match(/^\s*\*([^*]+)\*\s*\n/);
  if (!match) return { lead: null, body };
  return { lead: match[1].trim(), body: body.slice(match[0].length).replace(/^\n+/, '') };
}

/** Descriptions for pages whose source carries none. Written from the page itself. */
const DESCRIPTIONS = {
  '/architecture/': 'Understand the computational environment, from persistent identity to execution and governance.',
  '/start/': 'A guided reading sequence through Zeptosphere, from the manifesto to the architecture.',
  '/start/manifesto/': 'Computing beyond applications — a manifesto: computing beyond applications.',
  '/start/ambition/': 'Why the architecture has to work beyond one organisation: assets that outlive their makers, and entities hosted across independent providers.',
  '/start/active-entities/': 'Active Persistent Entities and the proximity principle: intelligence and governance brought as close as practical to the information they concern.',
  '/start/journey/': 'Why sharing information is harder than exchanging documents, and what a more capable kind of information would change.',
  '/explore/': 'What happens when we give information an existence of its own: six chapters on the architecture behind Zeptosphere.',
  '/explore/principles/': 'Continuity, granularity, proximity and independence — the four ideas the architecture rests on.',
  '/explore/entities/': 'What makes a digital entity persistent, and what makes it active.',
  '/explore/space/': 'How larger digital structures emerge from entities that discover and relate to one another.',
  '/explore/governance/': 'Different rights, responsibilities and interests inside one shared digital environment.',
  '/explore/intelligence/': 'Intelligent agents in an environment whose entities have capabilities of their own.',
  '/explore/possibilities/': 'From personal information to industrial ecosystems: what the architecture would have to survive.',
  '/explore/notes/': 'A note that keeps its identity when the application that created it is gone.',
  '/explore/collector/': 'An entity whose behaviour can be activated periodically, and whose results persist.',
  '/explore/reconstruction/': 'A behavioural contract that outlives the server that implemented it.',
  '/explore/research/': 'Ten open questions, A01–A10, and the investigations they propose.',
  '/build/': 'How to build a participant, and how to build an independent implementation.',
  '/build/morpheus/': 'Morpheus, the experimental entity server that Zeptosphere grew out of.',
  '/build/morpheus/conformance/': 'What conformance means here, what has been reported, and what is not claimed.',
  '/participate/': 'Ways to contribute without writing an entity server.',
  '/participate/about/': 'Origins, scope, status and governance of the research initiative.',
  '/participate/origins/': 'Where the ideas came from — ONE Record, air cargo, and why information itself might carry its own governance.',
};

const titles = {};

function sha256(buffer) {
  return createHash('sha256').update(buffer).digest('hex');
}

function splitFrontmatter(text) {
  if (!text.startsWith('---\n')) return { data: {}, body: text };
  const end = text.indexOf('\n---\n', 4);
  if (end === -1) return { data: {}, body: text };
  const raw = text.slice(4, end);
  const data = {};
  for (const line of raw.split('\n')) {
    const match = line.match(/^([a-zA-Z_]+):\s*(.*)$/);
    if (match) data[match[1]] = match[2].trim().replace(/^["']|["']$/g, '');
  }
  return { data, body: text.slice(end + 5) };
}

/** Remove the leading H1: the layout owns the page's single H1. */
function stripLeadingH1(body) {
  const match = body.match(/^\s*#\s+(.+?)\s*\n/);
  if (!match) return { title: null, body };
  return { title: match[1].replace(/\s+—\s+/g, ' — '), body: body.slice(match[0].length).replace(/^\n+/, '') };
}

/** Repoint package-relative asset paths at the published asset tree. */
function rewriteAssets(body) {
  return body
    .replace(/\]\((?:\.\.\/)+assets\//g, '](/assets/')
    .replace(/!\[([^\]]*)\]\(\.\.\/assets\//g, '![$1](/assets/');
}

/**
 * Cross-references between the source documents are written as sibling file names
 * ("PRINCIPLES.md"), which mean nothing on the web. Each is mapped to the route — or the download —
 * where that document actually lives. The source files are not edited: the mapping happens here,
 * when the page is generated.
 */
// Routes the construction package does not publish, added here rather than in content-source,
// which is hash-verified and must stay exactly as supplied.
const LOCAL_ROUTES = {
  '/start/positioning/': 'foundations/POSITIONING.md',
};

const MD_LINKS = {
  'MANIFESTO.md': '/start/manifesto/',
  'PRINCIPLES.md': '/architecture/principles/',
  'GLOSSARY.md': '/architecture/glossary/',
  'POSITIONING.md': '/start/positioning/',
  'Morpheus-SPEC-5.md': '/build/morpheus/spec/5/',
  'DESIGN.md': '/build/morpheus/design/',
  'ARCHITECTURE.md': '/architecture/',
};
const MD_LINKS_TECHNICAL = {
  'ARCHITECTURE.md': '/build/morpheus/architecture/',
  'DESIGN.md': '/build/morpheus/design/',
  'Morpheus-SPEC-5.md': '/build/morpheus/spec/5/',
  'PRINCIPLES.md': '/architecture/principles/',
  'GLOSSARY.md': '/architecture/glossary/',
};

/**
 * `<path:oid>` in a route table is a literal parameter name, but CommonMark reads `<scheme:rest>`
 * as an autolink and renders a link to nowhere. Escaping the angle brackets keeps the exact
 * characters visible as text, which is what the contract means.
 */
function escapeAutolinkLookalikes(body) {
  return body.replace(/<(path:[a-zA-Z0-9_]+)>/g, '&lt;$1&gt;');
}

function rewriteCrossReferences(body, sourceFile) {
  const map = sourceFile.startsWith('technical/morpheus/')
    ? { ...MD_LINKS, ...MD_LINKS_TECHNICAL }
    : MD_LINKS;
  return body.replace(/\]\((?:[^)]*\/)?([A-Za-z0-9._-]+\.md)(#[^)]*)?\)/g, (whole, name, hash) => {
    const route = map[name];
    if (!route) return whole;
    return `](${route}${hash || ''})`;
  });
}

async function main() {
  // 0 — the package's own hashes, checked before anything is read from it.
  const sums = (await readFile(path.join(SRC, 'SHA256SUMS'), 'utf8')).trim().split('\n');
  const failures = [];
  for (const line of sums) {
    const match = line.match(/^([a-f0-9]{64})\s+\*?(.+)$/);
    if (!match) continue;
    const [, expected, file] = match;
    const actual = sha256(await readFile(path.join(SRC, file)));
    if (actual !== expected) failures.push(file);
  }
  if (failures.length) {
    console.error('Source hashes do not match SHA256SUMS:', failures.join(', '));
    process.exit(1);
  }
  console.log(`sources: ${sums.length} files verified against SHA256SUMS`);

  const routes = {
    ...JSON.parse(await readFile(path.join(SRC, 'ROUTES.json'), 'utf8')),
    ...LOCAL_ROUTES,
  };

  // 1 — clean generated trees.
  // Only remove the generated Architecture index; preserve the hand-built atlas.
  await rm(path.join(ROOT, 'src/pages/architecture/index.md'), { force: true });
  await rm(path.join(ROOT, 'src/pages/start'), { recursive: true, force: true });
  await rm(path.join(ROOT, 'src/pages/explore'), { recursive: true, force: true });
  await rm(path.join(ROOT, 'src/pages/build'), { recursive: true, force: true });
  await rm(path.join(ROOT, 'src/pages/participate'), { recursive: true, force: true });
  await rm(path.join(ROOT, 'src/content/documents/architecture'), { recursive: true, force: true });
  await rm(path.join(ROOT, 'src/content/documents/build'), { recursive: true, force: true });
  await rm(path.join(ROOT, 'public/assets'), { recursive: true, force: true });
  await rm(path.join(ROOT, 'public/downloads'), { recursive: true, force: true });

  await cp(path.join(SRC, 'assets'), path.join(ROOT, 'public/assets'), { recursive: true });

  // 2 — downloads: the raw artefacts, byte for byte.
  const downloads = [
    ['technical/morpheus/Morpheus-SPEC-5.md', 'downloads/morpheus/Morpheus-SPEC-5.md'],
    ['technical/morpheus/Morpheus-SPEC-5-uncertainties.json', 'downloads/morpheus/Morpheus-SPEC-5-uncertainties.json'],
    ['technical/morpheus/ARCHITECTURE.md', 'downloads/morpheus/ARCHITECTURE.md'],
    ['technical/morpheus/DESIGN.md', 'downloads/morpheus/DESIGN.md'],
    ['foundations/ActivePEC-ARCHITECTURE.md', 'downloads/foundations/ActivePEC-ARCHITECTURE.md'],
    ['foundations/PRINCIPLES.md', 'downloads/foundations/PRINCIPLES.md'],
    ['foundations/GLOSSARY.md', 'downloads/foundations/GLOSSARY.md'],
    ['foundations/MANIFESTO.md', 'downloads/foundations/MANIFESTO.md'],
    ['foundations/POSITIONING.md', 'downloads/foundations/POSITIONING.md'],
  ];
  const manifest = [];
  for (const [from, to] of downloads) {
    const bytes = await readFile(path.join(SRC, from));
    const target = path.join(ROOT, 'public', to);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, bytes);
    manifest.push({ source: from, published: '/' + to, bytes: bytes.length, sha256: sha256(bytes) });
  }

  // 3 — the pages. Titles are resolved first so prev/next labels can name pages not yet written.
  const prepared = [];
  for (const [route, sourceFile] of Object.entries(routes)) {
    if (route === '/') continue; // composed by hand in src/pages/index.astro
    const raw = await readFile(path.join(SRC, sourceFile), 'utf8');
    const { data, body } = splitFrontmatter(raw);
    const stripped = stripLeadingH1(body);
    prepared.push({
      route, sourceFile, data, body: stripped.body,
      title: data.title || stripped.title || route,
    });
    titles[route] = data.title || stripped.title || route;
  }

  const written = [];
  for (const item of prepared) {
    const { route, sourceFile, data, body, title } = item;
    const pageTitle = route === '/architecture/' ? 'Architecture' : title;
    const description = data.description || DESCRIPTIONS[route] || '';
    const cleanBody = escapeAutolinkLookalikes(rewriteCrossReferences(rewriteAssets(body), sourceFile));

    if (TECHNICAL.has(route)) {
      const meta = TECHNICAL_META[route];
      const target = path.join(ROOT, 'src/content/documents', route.slice(1), 'index.md');
      await mkdir(path.dirname(target), { recursive: true });
      const section = route.startsWith('/architecture/') ? 'Architecture' : 'Build / Morpheus';
      const eyebrow = `${section.toLowerCase()} / ${meta.label.toLowerCase()}`;
      const front = [
        '---',
        `title: ${JSON.stringify(title)}`,
        `description: ${JSON.stringify(description)}`,
        `eyebrow: ${JSON.stringify(EYEBROWS[route] || eyebrow)}`,
        `label: ${JSON.stringify(meta.label)}`,
        `publicationStatus: ${JSON.stringify(meta.status)}`,
        `revision: ${JSON.stringify(meta.revision)}`,
        `sourceFile: ${JSON.stringify(meta.source)}`,
        `section: ${JSON.stringify(section)}`,
        `order: ${meta.order}`,
        `---`,
        '',
      ].join('\n');
      await writeFile(target, front + cleanBody);
      written.push({ route, kind: 'technical', source: sourceFile, title });
    } else {
      const target = path.join(ROOT, 'src/pages', route.slice(1), 'index.md');
      await mkdir(path.dirname(target), { recursive: true });
      const experience = EXPERIENCE[route];
      let pageBody = cleanBody;
      if (route === '/architecture/') {
        // Presentation-only pathways; the original architecture text and anchors follow unchanged.
        pageBody = '[Interactive atlas](/architecture/atlas/) · [Principles](/architecture/principles/) · [Glossary](/architecture/glossary/) · [Markdown source](/downloads/foundations/ActivePEC-ARCHITECTURE.md)\n\n' + pageBody;
      }
      let lead = null;
      if (experience?.takeLead) {
        const taken = takeLead(pageBody);
        lead = taken.lead;
        pageBody = taken.body;
      }
      // Landing pages carry their description as the hero lead — copy that already exists. Essays
      // with a drawing do not: the drawing and the note carry the opening, and repeating the
      // summary would say the same thing twice.
      if (!lead && experience && experience.art === false) lead = description;
      const layout = path.relative(
        path.dirname(target),
        path.join(ROOT, experience?.layout ?? 'src/layouts/Editorial.astro')
      );
      const section = EDITORIAL[route].section;
      const sequence = SEQUENCE[section];
      const index = sequence.indexOf(route);
      const prev = index > 0 ? sequence[index - 1] : null;
      const next = index >= 0 && index < sequence.length - 1 ? sequence[index + 1] : null;
      const front = [
        '---',
        `layout: ${JSON.stringify(layout)}`,
        `title: ${JSON.stringify(pageTitle)}`,
        `description: ${JSON.stringify(description)}`,
        `section: ${JSON.stringify(section)}`,
        `status: ${JSON.stringify(data.status || 'draft')}`,
        ...(experience ? [
          `experience: ${JSON.stringify(experience.experience)}`,
          `chapterLabel: ${JSON.stringify(experience.chapterLabel)}`,
          `eyebrow: ${JSON.stringify(experience.eyebrow)}`,
          experience.heroNote ? `heroNote: ${JSON.stringify(experience.heroNote)}` : null,
          'art' in experience ? `art: ${JSON.stringify(experience.art)}` : null,
          lead ? `lead: ${JSON.stringify(lead)}` : null,
        ].filter(Boolean) : []),
        prev ? `prevHref: ${JSON.stringify(prev)}` : 'prevHref: null',
        prev ? `prevLabel: ${JSON.stringify(titles[prev] || prev)}` : 'prevLabel: null',
        next ? `nextHref: ${JSON.stringify(next)}` : 'nextHref: null',
        next ? `nextLabel: ${JSON.stringify(titles[next] || next)}` : 'nextLabel: null',
        '---',
        '',
      ].join('\n');
      await writeFile(target, front + pageBody);
      written.push({ route, kind: 'editorial', source: sourceFile, title: pageTitle });
    }
  }

  await writeFile(path.join(ROOT, 'src/data/routes.json'),
    JSON.stringify({ routes: written, downloads: manifest }, null, 2));

  console.log(`pages: ${written.length} generated (${written.filter((p) => p.kind === 'technical').length} technical, ${written.filter((p) => p.kind === 'editorial').length} editorial)`);
  console.log(`downloads: ${manifest.length} raw artefacts copied`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
