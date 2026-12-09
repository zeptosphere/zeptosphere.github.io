# ActivePEC website

The publication for **ActivePEC — Active Persistent Entity Computing**, built from the
construction package of 9 December 2026 as an Astro static site, with Starlight for the technical
documents.

**Status: local preview only.** No repository has been created, nothing has been pushed, no domain
has been touched, and no deployment workflow is enabled. The release gate refuses to build a
release until `release-manifest.json` carries the owner's approval for the exact commit.

## Commands

```bash
npm ci                  # install the pinned dependencies
npm run dev             # development server on http://localhost:4321
npm run build           # preview build: prepare, render diagrams, astro build → dist/
npm run preview         # serve dist/ on http://localhost:4321
npm run check           # content checks: hashes, downloads, route map, release state
npm test                # site tests: routes, links, overflow, a11y, search, no-JS, screenshots
npm run build:release   # refuses unless release-manifest.json approves this commit
```

`npm run build` runs three preparation steps first: `prepare.mjs` generates the pages from
`content-source/`, `render-diagrams.mjs` draws every Mermaid diagram to static SVG, and
`robots.mjs` writes the robots file for the build mode.

Environment:

| Variable | Default | Purpose |
|---|---|---|
| `SITE_URL` | `https://activepec.org` | canonical origin for canonical links and the sitemap |
| `SITE_BASE` | `/` | deployment subpath, e.g. `/ActivePEC` for a project page |
| `RELEASE` | unset | `1` for a release build (removes noindex, allows sitemap) |

## How the site is built

```
content-source/          the construction package, byte-identical, never edited
  SHA256SUMS             checked before anything is read
  ROUTES.json            the 23 route → source map
scripts/
  prepare.mjs            sources → src/pages/*.md and src/content/docs/**/index.md
  render-diagrams.mjs    Mermaid → public/diagrams/<hash>{,-dark}.svg (cached by hash)
  check.mjs              content checks (npm run check)
  release-check.mjs      release gate (no approval, no release)
  robots.mjs             robots.txt for the build mode
src/
  layouts/Editorial.astro      the editorial reading template
  components/                  Header, Footer, ThemeToggle, Starlight PageTitle override
  components/starlight/        overrides for Starlight
  plugins/                     rehype/remark: base paths, figures, static Mermaid
  styles/                      tokens.css, editorial.css, home.css, technical.css
  pages/                       homepage, search, and generated editorial routes
  content/docs/                generated technical documents (Starlight)
  lib/                         base-aware URL helper, diagram hashing
public/
  assets/                      brand and illustration SVGs from the package
  diagrams/                    rendered Mermaid (committed: deterministic, hash-named)
  downloads/                   raw artefacts, byte-identical to their sources
tests/run.mjs            the acceptance checks that can be executed
```

Generated trees (`src/pages/start|explore|build|participate`, `src/content/docs/architecture|build`,
`public/assets`, `public/downloads`) are derived and are not committed. Delete them and run
`npm run build`: they are rebuilt from bytes whose hashes were verified first.

## Source to route

Every route is generated from the file named in `content-source/ROUTES.json`:

| Route | Source | Template |
|---|---|---|
| `/` | WEBSITE-BRIEF §5 (composed by hand in `src/pages/index.astro`) | editorial |
| `/start/`, `/start/manifesto/`, `/start/entities/`, `/start/behaviour/`, `/start/structure/`, `/start/ai/` | `editorial/start/*.md` | editorial |
| `/explore/`, `/explore/notes/`, `/explore/collector/`, `/explore/reconstruction/`, `/explore/research/` | `editorial/explore/*.md` | editorial |
| `/build/`, `/build/morpheus/`, `/build/morpheus/conformance/` | `editorial/build/*.md` | editorial |
| `/participate/`, `/participate/about/` | `editorial/participate/*.md` | editorial |
| `/architecture/` | `foundations/ActivePEC-ARCHITECTURE.md` | Starlight |
| `/architecture/principles/` | `foundations/PRINCIPLES.md` | Starlight |
| `/architecture/glossary/` | `foundations/GLOSSARY.md` | Starlight |
| `/build/morpheus/architecture/` | `technical/morpheus/ARCHITECTURE.md` | Starlight |
| `/build/morpheus/design/` | `technical/morpheus/DESIGN.md` | Starlight |
| `/build/morpheus/spec/5/` | `technical/morpheus/Morpheus-SPEC-5.md` | Starlight |

`/search/` is a utility route (Pagefind), not one of the 23 content routes.

## What is deliberately not here

- No analytics, cookies, accounts, forms or third-party requests.
- No repository link: no public repository exists, and a link to a private one would be a dead end.
- No conformance bundle: the exact judging profile and logs are not in the package.
- No licensed display fonts: Inter, Source Serif 4 and IBM Plex Mono were not supplied, and the
  design system forbids fetching fonts at runtime. System fallbacks are used.

Deviations and decisions are recorded in `DEVIATIONS.md`; publication and rollback steps are in
`PUBLICATION.md`.
