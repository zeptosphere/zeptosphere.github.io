# Experience v2 — stages 1–3

**Branch** `experience-v2` · commit `a9dd180` · 9 December 2026
**Built:** the shared shell, the homepage and the identity page. **Not built yet:** behaviour,
structure, the architecture atlas, and the eleven remaining editorial routes.

Local preview: `http://mac-mini:4400/` (or `http://localhost:4400/` on this machine).

## What is here

| Route | What it is now |
|---|---|
| `/` | The prototype's composition: midnight field, three-line display headline, the drawn entity space with a pause control, the statement section, four portals with their own motifs, and the closing statement |
| `/start/entities/` | Hero, lede, the identity lab, then the article cut into four numbered chapters |

Two components carry the design and can be reused for every remaining page:

- **`ExperienceShell.astro`** — brand, the five real destinations with `aria-current`, search, the
  three-state theme control, and a footer whose last line is the next step in the reading sequence.
- **`Experience.astro` / `ExperienceIdentity.astro`** — the page layouts. The identity one inserts
  the lab into the article, between the lede and the first chapter.

**The article is never copied.** A rehype pass cuts the generated Markdown at its own H2 headings:
everything before the first heading becomes the lede, each heading opens a chapter labelled
`01 / Identity`. The label comes from the frontmatter the generator writes; the text comes from the
source. Add a heading to `editorial/start/entities.md` and a fifth chapter appears on the next
build, with no other edit.

Route-specific layouts live in a registry in `scripts/prepare.mjs`, outside the trees the generator
rewrites, so a clean build cannot delete them.

## Tests

```
PASS  AC01  All 23 routes render with exactly one H1
PASS  AC04  Internal links, anchors and assets resolve — 23 pages crawled
PASS  AC05  No page-wide overflow at 320/375/768/1024/1440
PASS  AC06  Accessibility scan, six pages, both themes — no violations
PASS  AC06k Keyboard: skip link, theme control
PASS  AC06t Theme choice survives moving between templates
PASS  V03   Identity lab: state changes, identity does not; reset restores
PASS  V07   Motion pauses; reduced motion removes it and the control
PASS  AC08  Every figure has an alternative; no broken images
PASS  AC10  Stable anchors, revision/status, no overclaim, no duplicate ids
PASS  AC11  Search returns results for eight required terms
PASS  AC13  Reading and navigation work without JavaScript
PASS  SHOT  Screenshots: seven pages, three widths, two themes
```

Thirteen checks, all passing. `V03` drives all four controls and asserts that `N-001` never changes;
`V07` checks the computed `animation-play-state`, and that a browser asking for reduced motion gets
no animation and no pause control.

One defect found and fixed on the way: `.xp a { color: inherit }` outranked `.xp-cta`, so the
primary button was light text on turquoise — 1.51:1 in dark, 2.57:1 in light. The scan caught it in
both themes; the button now carries its own colour at higher specificity.

## Acceptance against ACCEPTANCE.md

| ID | State |
|---|---|
| V01 | **PARTIAL** — two of the five anchor pages exist; three are stages 4–5 |
| V02 | **PASS for the four portals**: home links to 01, 02, 03 and `/architecture/`, and every section of the navigation |
| V03 | **PASS** |
| V04 | NOT RUN — behaviour page is stage 4 |
| V05 | NOT RUN — structure page is stage 4 |
| V06 | NOT RUN — atlas is stage 5 |
| V07 | **PASS** |
| V08 | **PASS** — 23 routes, anchors, navigation and downloads intact; the atlas is not yet added |
| V09 | **PASS** — 68 source files verified, 9 downloads byte-identical |
| V10 | **PASS** — two clean builds; custom layouts and assets survive |
| V11 | **PASS** — theme persists across templates; both themes readable on the new pages |
| V12 | **PASS** — no overflow at 320, 390, 768 or desktop |
| V13 | **PASS for the new pages** — axe clean in both themes; keyboard walkthrough of the lab |
| V14 | **PASS** — article and reference readable without JS; the lab's first state is static HTML and its status is labelled |
| V15 | **PASS** — root and subpath builds; search indexes the new pages |
| V16 | NOT RUN — the eleven remaining routes are stage 6 |
| V17 | **PASS** — no new dependencies, no external requests, nothing published |
| V18 | **PASS** — full suite green; deviations below |

## Deviations, all deliberate

1. **Portal 04 points at `/architecture/`.** The prototype's fourth portal opens the atlas; the atlas
   is stage 5. Until then the portal leads to the architecture reference rather than to a route that
   would be a dead link.
2. **The light theme is a proposal of ours.** The prototypes are dark-only. The light counterpart
   keeps the geometry, inverts the field, and darkens the accent to `#0f6b74` for contrast on paper.
   It is not in the package and needs your eye.
3. **Fonts are the system's.** The prototypes declare no webfont; the display face is the platform
   grotesque, the reading face Georgia, the labels the mono. Nothing is downloaded, and nothing
   needs a licence. It will look slightly different on Windows, which is the cost of that choice.
4. **The prototype's pull-quote aside is not implemented.** "An entity is not its state" is a
   sentence I would be writing, not one the source contains; I have left it out rather than
   invent editorial copy. Say if you want it as a labelled quotation from the manifesto.
5. **The header differs between migrated and unmigrated routes** until stage 6. `/`, `/start/entities/`
   and the atlas use the new shell; the rest still wear the previous header. The split disappears
   when the remaining routes are migrated.
6. **`/search/` keeps its current page** and is reached from the new header; restyling it to the new
   language is part of stage 6.
7. **The lab's stage is a fixed drawing** at 480×300, scaled by the layout. The prototype draws it
   dynamically from the same geometry; here the spokes are static elements shown and hidden, so the
   DOM is stable for assistive technology and the page has a first state without JavaScript.

## What stage 4–7 would need

- **Stage 4** — Behaviour and structure, each with its own lab. The behaviour lab needs a time
  control (advance the schedule, simulate a failure and a recovery); the structure lab needs a
  proposal that can be validated and refused. Both are more logic than the identity lab.
- **Stage 5** — The atlas as `/architecture/atlas/`, with three topology views, dependency
  highlighting, and links into the real Starlight anchors. Each anchor must be checked against the
  reference, not transcribed.
- **Stage 6** — Eleven routes: manifesto as a visual essay, the two indexes as destinations, research
  as a notebook, the three case studies as annotated records, build as a pathway, about as history.
- **Stage 7** — Light mode sign-off, the full V01–V18 run, the screenshot set and the release
  allowlist.

My recommendation stands: look at the style and the lab before stage 4, because the behaviour and
structure labs will inherit whatever we settle here.
