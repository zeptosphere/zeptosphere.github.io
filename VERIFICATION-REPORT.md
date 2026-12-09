# ActivePEC website — verification report

**Build:** local preview, 9 December 2026 · **Status:** ready for owner review, not published
**Project:** `~/dev/activepec/website` · **Preview:** `http://127.0.0.1:4400/` (local only)

This report states what was tested, what passed, and what was not tested. A check that was not run
is reported as NOT TESTED; nothing is claimed on the strength of having been built.

---

## 1. What was built

An Astro 7 static site with Starlight for the technical documents, generated from the construction
package without editing it.

```
25 HTML pages                  23 content routes + /search/ + 404
71 Mermaid diagrams            rendered at build time, light and dark SVG (142 files, 2.9 MB)
8 raw downloads                byte-identical to their sources (SPEC-5, uncertainties, docs)
68 package files               verified against SHA256SUMS before any page is generated
```

Two reading templates:

- **editorial** — serif body at a 68-character measure, no sidebar, kicker, standfirst, reading
  sequence, figures with captions;
- **technical** — sans body at 80 characters, sidebar with the five destinations, page outline,
  revision/status bar, source download links.

Both share the tokens, the header, the theme control and the footer.

## 2. Environment

| Component | Version |
|---|---|
| Node | 26.8.2 (local build), 22 (CI workflow) |
| npm | 12.0.2 |
| Astro | 7.4.14 |
| Starlight | 0.43.2 |
| @astrojs/markdown-remark | installed (Astro 7's default processor does not run remark/rehype plugins) |
| mermaid-cli | 12.2.0 (build-time only) |
| Pagefind | bundled with Starlight |
| Test browser | Chrome via Playwright (`channel: chrome`) |

## 3. Acceptance criteria

| ID | Requirement | Result | Evidence |
|---|---|---|---|
| AC01 | All 23 routes render, no collision, one H1 | **PASS** | 23 routes, one `h1` each; `/search/` checked separately |
| AC02 | Homepage uses the approved proposition, expanded name, two pathways, examples and evidence limits | **PASS (built) / NOT TESTED (editorial approval)** | built from WEBSITE-BRIEF §5 verbatim for the hero; visual review by owner outstanding |
| AC03 | Two layouts share navigation, tokens and theme; differ in reading structure | **PASS** | screenshots, `architecture-desktop-*` vs `manifesto-desktop-*` |
| AC04 | All internal links, anchors, assets and downloads resolve; base-prefixed deployment | **PASS** | 23 pages crawled, 0 broken; subpath build `/ActivePEC` — 24 routes, no URL escapes the base |
| AC05 | No page-wide overflow at 320/375/768/1024/1440; code and tables scroll locally | **PASS** | 115 page/width combinations, document width never exceeds viewport |
| AC06t | The light/dark choice survives moving between an editorial page and a technical document | **PASS** | dark chosen on `/build/` holds on `/architecture/`; light chosen there holds on `/start/manifesto/`; Auto clears the stored value |
| AC06 | Keyboard menu/search/theme, skip link, focus return, heading order, visible focus | **PASS** | automated axe scan, six pages, two themes: 0 violations (WCAG 2.0/2.1 A + AA); keyboard script: skip link first tab stop, menu toggles, Escape closes, theme applies |
| AC07 | WCAG 2.2 AA target, contrast, non-colour cues, reduced motion, zoom/reflow | **PARTIAL** | contrast and reflow covered by the axe scan and the 320 px width; **forced colours and 200 % browser zoom NOT TESTED**; reduced motion honoured in CSS but not verified in a browser with the OS setting |
| AC08 | All SVGs and Mermaid render with text alternatives; labels legible | **PASS** | every figure has a caption or a description; all image URLs return 200; diagrams inspected in both themes |
| AC09 | Code, JSON, math and headers faithful; normative source exact bytes | **PASS** | 8 downloads compared byte-for-byte with their sources; SPEC-5 page renders from those bytes |
| AC10 | Stable anchors, revision/status, no invented conformance claims | **PASS** | `#P01`–`#P10`, `#A01`–`#A10` present; no duplicate ids anywhere; SPEC-5 shows revision, status, source link; no "57/58" or "verified conformance" text anywhere on the site |
| AC11 | Search finds ActivePEC, the expanded name, entity, identity, persistence, behaviour, Morpheus, SPEC-5 | **PASS** | 8 queries, all non-empty |
| AC12 | Clean install, build, check and test from checkout | **PASS** | `npm ci` from the lockfile, then `npm run check`, `npm run build`, `npm test` |
| AC13 | Reading and navigation work without JavaScript | **PASS** | home, manifesto and principles read with JS disabled; theme falls back to the OS preference |
| AC14 | No unapproved sources, credentials, internal evidence, private paths or telemetry | **PASS** | repository scan for tokens, keys, home paths: no matches; internal evidence and review documents are not copied into `public/`; no analytics, fonts or third-party requests |
| AC15 | Local preview isolated; release requires an approved commit and manifest | **PASS** | `npm run build:release` refuses: "approved is not true… allowlist is empty"; deploy workflow is `workflow_dispatch` only, behind a protected environment |
| AC16 | Metadata, canonical URLs, sitemap and robots match the release host | **PASS (preview shape) / NOT TESTED (live host)** | canonical `https://activepec.org/…` on every page; preview `robots.txt` disallows all and every page carries `noindex` until `RELEASE=1` |
| AC17 | Fonts and assets licensed; no external font or analytics requests | **NOT TESTED (licensing)** | no font files shipped, no runtime font requests; the package contains no licence documents, so redistribution terms for the illustrations cannot be confirmed by me |
| AC18 | Visual review and owner sign-off | **NOT TESTED** | awaiting the owner |
| AC19 | GitHub owner/repo, visibility, hosting plan, domain ownership authorised | **NOT TESTED** | no repository created, no Pages enabled, `activepec.org` not registered |
| AC20 | Post-release HTTPS and rollback | **NOT APPLICABLE** | nothing is deployed |

Website-brief criteria W01–W12 are covered by the rows above: W01/AC02, W02/AC04, W03/AC03,
W04/AC06–AC07, W05/AC08, W06/AC09–AC10, W07/AC10, W08/AC11, W09/AC12, W10/AC14, W11/AC16,
W12/AC18.

Design-system criteria DS01–DS10: DS01–DS08 and DS10 are covered above; **DS09 (font and asset
licences) is NOT TESTED**, for the reason in AC17.

## 4. Automated checks, as run

```
PASS  AC01   All 23 routes render with exactly one H1 — 23 routes, one H1 each
PASS  AC04   Internal links, anchors and assets resolve — 23 pages crawled, no broken targets
PASS  AC05   No page-wide horizontal overflow at five widths — 115 page/width combinations
PASS  AC06   Accessibility scan, six pages, both themes — no violations (WCAG 2.0/2.1 A + AA)
PASS  AC06k  Keyboard: skip link, menu disclosure, theme control
PASS  AC06t  Theme choice survives crossing templates
PASS  AC08   Every figure has an alternative; no broken images
PASS  AC10   Stable anchors, revision/status, no overclaim, no duplicate ids
PASS  AC11   Search returns results for eight required terms — 8 queries, all non-empty
PASS  AC13   Reading and navigation work without JavaScript
PASS  SHOT   Screenshots: six pages, three widths, two themes — 36 images
```

Subpath build, separately:

```
PASS subpath build — 24 routes under /ActivePEC, no internal URL escapes the base
```

Release gate, negative test:

```
Release build refused. This build is only authorised as a preview.
  - release-manifest.json: approved is not true
  - release-manifest.json: approvedBy is empty
  - release-manifest.json: approvedCommit is empty
  - release-manifest.json: routes allowlist is empty
```

## 5. Defects found and fixed during construction

Recorded because they are the kind that survive to production if nobody looks.

1. **The dark hero rendered light.** `.on-dark` set the custom properties but not `color`, and
   `body` had already resolved `var(--ink)` against the light palette, so the inherited text colour
   was dark on dark. The invitation section had the same fault and its text was invisible.
2. **Both theme variants of every figure were visible.** The hide rule was `.figure-dark
   { display: none }`, beaten by a later single-class rule of equal specificity; every diagram
   therefore showed its dark twin in the light theme. Fixed with compound selectors in one place.
3. **The current sidebar item was invisible** in dark theme: Starlight painted the label in the same
   colour as its own pill. The label now uses the on-accent colour.
4. **`<path:oid>` became a link to nowhere**, because CommonMark reads `<scheme:rest>` as an
   autolink. Escaped at generation time; the source is untouched.
5. **Scrollable code blocks were not keyboard reachable** (WCAG 2.1.1) under Starlight's default code
   component. Expressive Code is disabled and every `<pre>` carries `tabindex="0"`.
6. **Starlight's search button failed WCAG 2.5.3** (visible `⌘K` hint not in the accessible name);
   the hint is hidden, the shortcut still works.
7. **The search button's label rule also matched the current-page pill** — caught by the same scan.
8. **The theme choice was lost at every template boundary.** Editorial pages stored `activepec-theme`;
   Starlight's technical pages store `starlight-theme`. Choosing dark on `/build/` and opening
   `/architecture/` gave a light page. Both templates now use Starlight's key and semantics
   (`light`, `dark`, empty string for Auto), with a migration for anyone who chose under the old key.
9. **The P01–P10 anchors were duplicated three times** while two plugins both tried to place them.
   One plugin now owns them, and the test suite fails on any duplicate id.

## 6. What is deliberately not on the site

- **No conformance claim.** SPEC-5 is presented as a candidate contract. The 57/58 result is not
  published: the judging profile, configuration and logs are not in the package, and a reported
  result from one run is not a verified one.
- **No repository link.** No public repository exists; a private link would be a dead end.
- **No contact channel, mailing list or forum.** The Participate page says these are not yet
  established, which is what the source says.
- **No licensing statement beyond "not yet decided".**
- **No analytics, cookies, accounts, forms or third-party requests.**

## 7. State of GitHub and the domain

- **GitHub:** a fine-grained token exists on this machine, scoped to the `ActivePEC` repository only
  (`GET /user/repos` returns exactly one). The repository `skystrategy/ActivePEC` exists, is
  **private and empty**. Nothing has been pushed.
- **Local git:** repository initialised, one commit — see the delivery manifest.
- **Pages:** not enabled.
- **Domain:** `activepec.org` is **not registered**. The .org registry answers "Domain not found";
  there is no DNS to configure until it is.

## 8. What the owner has to decide

1. **Approve the visuals** (AC18/DS10) — screenshots are in `screenshots/`.
2. **The three editorial additions** listed in `DEVIATIONS.md` §11 — homepage connective copy, page
   descriptions, footer wording.
3. **Licensing** — for the texts, and the redistribution status of the supplied illustrations.
4. **Code blocks** — keep plain `<pre>` (accessible, no copy button) or accept a copy button as a
   scripted enhancement.
5. **Repository visibility** — private first, public only if the source should be public; the
   package contains internal evidence that must not be published.
6. **Whether to register `activepec.org`**, and where DNS will be managed.
7. **The release allowlist** — which of the 23 routes may appear in a first public release. The
   brief suggests starting with the homepage, manifesto, principles, glossary, architecture,
   approved component documents, conformance and about.
