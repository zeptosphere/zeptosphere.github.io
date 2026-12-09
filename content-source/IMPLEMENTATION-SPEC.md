# ActivePEC website — implementation specification
Draft 0.1 | 9 December 2026

## 1. Architecture decision
Use Astro static output with Starlight for Architecture and technical Build pages; custom Astro layouts for homepage, Start Here, Explore, Participate and Build landing. Starlight is an Astro integration, not a separate hosting platform. One origin and common navigation, theme and search. GitHub Actions builds; GitHub Pages hosts. No server runtime, Morpheus dependency, database or CMS. Validate framework combination first; exact compatible releases and Node LTS selected by Hermes at construction, recorded in package.json, lockfile and environment version file. Use npm ci and reproducible scripts. Official references: https://docs.astro.build/en/guides/deploy/github/ and https://starlight.astro.build/ .

## 2. Source and route contract
ROUTES.json maps all 23 routes to supplied sources. The homepage is composed from WEBSITE-BRIEF §5, not a render of the internal brief. Keep a single authoritative Markdown source per page; generate framework adapters/frontmatter as needed. The manifesto duplicate must be byte-identical to the foundation source. Avoid duplicate H1 from layout and Markdown. Starlight route generation must not collide with custom Astro routes. Preserve trailing slash conventions, stable P01–P10 and A01–A10 anchors, versioned SPEC-5 route, and exact case-sensitive identifiers. Map relative source links and asset paths at render time; never modify frozen source to repair links. Use a central base-aware URL helper for navigation, search results, images, downloads and canonical links. Test root and GitHub project subpath builds separately. No placeholder links or invented GitHub URL.

## 3. Suggested implementation tree
```
package.json / package-lock.json / astro.config.mjs
src/layouts/Editorial.astro
src/components/ (Header, Footer, Theme, Figure, EvidenceNote, Metadata)
src/pages/ (editorial routes)
src/content/docs/ (generated or canonical technical content)
src/styles/ (tokens, editorial, technical)
content-source/ (approved canonical inputs)
public/assets/ (approved SVGs and fonts)
public/downloads/ (generated approved raw artefacts only)
scripts/ (prepare, validate, release manifest)
tests/ (route, link, browser, accessibility checks)
.github/workflows/ (CI, gated deployment)
```
Adapt to framework conventions; never place the entire handover directory in public/. Keep internal evidence and nonapproved source in a separate private workspace. Store source hashes in release manifest. Do not commit generated duplicates as separately editable source.

## 4. Visual and editorial requirements
DESIGN-SYSTEM governs exact palette, typography, spacing and breakpoints; WEBSITE-BRIEF governs hierarchy and copy. Homepage: dark split hero, organizing-model comparison, three cases, evidence and limits, Architecture/Build links, invitation and footer. Editorial: 720px reading measure, serif body, no persistent docs sidebar, reading sequence and contextual links. Technical: sans body, 880px maximum content, responsive sidebar/outline, revision/status, source links, copyable code. Global max 1440px. Use supplied SVG variants, meaningful alt and captions, adjacent text for complex diagrams, no diagram motion by default. Use local licensed fonts only, verify redistribution notices; fallbacks until approved. Common System/Light/Dark preference across templates. Mobile menu accessible disclosure, focus return, skip link and clear focus. No colour-only meaning. Preserve technical math, tables, exact code and JSON examples. Do not treat the full site as a default Starlight theme.

## 5. Markdown, diagrams, search
Select a compatible Markdown pipeline, including math support where required. Treat input as trusted reviewed publication material but do not execute embedded code or unsanitized arbitrary HTML. Render Mermaid to static SVG at build time where feasible using pinned local tooling, with strict security, no remote calls and visible textual alternative. Check every diagram, including dark theme and long labels. Preserve original fenced source in downloadable Markdown. Use a single static search index across editorial and docs (e.g. Pagefind); if Starlight indexing excludes editorial pages, extend or replace search consistently. Index only approved public pages in release builds. Keyboard operable search; no network search service. Reading/navigation works without JS; search may require JS.

## 6. Technical fidelity and evidence
Render the candidate SPEC-5 without rewriting normative text or examples; presentation metadata outside the body. Raw approved SPEC-5 and uncertainty JSON must match SHA256SUMS, linked only when approved. Show candidate status and scope; 57/58 is reported for a previous reconstruction run, not verified SPEC-5 conformance. No complete conformance bundle promised. Exact judging suite, configuration and logs remain absent. Keep evidence register internal; release only reviewed evidence. Do not expose private paths, live secrets, operational data or unrelated archives. If frozen text contains material inappropriate for release, hold the route or issue explicitly approved separate redacted revision. Never imply a security audit or production readiness.

## 7. Build and release pipeline
Provide `npm run dev`, `npm run build`, `npm run preview`, `npm run check` (type/content checks), and `npm run test` (route/link/browser checks); document any additional commands. Separate local preview (all draft routes) from release (explicit owner-approved allowlist). Release build fails if no approval manifest or if hashes/routes do not match. Filter navigation, search, sitemap, downloads and output to allowlist; no hidden draft assets. Stage locally with noindex; noindex is not privacy. CI on pull requests builds and tests without deployment; use least privileges. Deployment workflow initially manual and disabled/unconfigured, then approved protected environment where available; official Astro action or equivalent pinned implementation and official Pages artifact/deploy actions. Read permission for build, Pages write and id-token write only for deploy. No secrets in code; avoid untrusted PR deployment. Pin actions to reviewed immutable SHAs where practical. Do not publish an internal repository merely to enable Pages. Verify account plan, visibility and domain ownership separately.

## 8. Metadata and operations
Expanded name in homepage title/H1 context and description, distinct titles/descriptions, canonical URL based on approved site configuration, WebSite structured data, sitemap and robots for release, local favicon, no invented social profiles. Custom domain root vs repo subpath must be tested. DNS changes only with approval and current official GitHub instructions; HTTPS enforced once available. No analytics, cookie banner or contact form by default. Use approved license and contribution links only. Document future editorial workflow (branch, review, checks, approved release), release tags, exact source hashes and rollback to last approved commit/artifact. Maintain a decision register; report every deviation rather than silently fixing conceptual content.
