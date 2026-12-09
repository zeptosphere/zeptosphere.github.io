# Experience v2 — stage 6: the rest of the publication

**Branch** `experience-v2` · 9 December 2026
**Scope:** the sixteen editorial routes and the search page now use the experience shell and its
tokens. Nothing in `content-source/` was edited: every page is still generated from the package and
still checked against `SHA256SUMS` before the build.

## Two treatments, chosen by content

**Landing pages** — `/start/`, `/explore/`, `/participate/`, `/participate/about/`, `/build/`,
`/build/morpheus/`, `/build/morpheus/conformance/`:

> statement on the left, **the page's own headings as a contents column** on the right, then the
> article as numbered sections. No drawing. Their description, which already existed as metadata,
> becomes the hero lead.

**Essays** — `/start/manifesto/`, `/start/ai/`, `/explore/notes/`, `/explore/collector/`,
`/explore/reconstruction/`, `/explore/research/`:

> eyebrow, display title, drawing on the right, and the article in numbered chapters. Where the
> source opens with an italic question, it is taken out and used as the hero lead — the argument
> starts with the question rather than with the heading.

Each essay carries the drawing that matches its subject: the field for the manifesto, the
capability for the AI essay and the collector, the note for the notes case study, the cloud for
reconstruction and research.

## Three defects this stage exposed

**The footer was never aligned.** `.xp-main` had a max-width and a 36 px gutter; `.xp-footer` had
neither, so from the first xp page the footer ran to the edges of the window while everything above
it sat in a column. It only became visible once search put a short page next to a footer. Fixed on
every page at once.

**A page with no headings lost its typography.** The chapter pass returned early when it found no
`<h2>`, which left the article's children unwrapped — `/start/` rendered as plain sans body at full
width instead of serif in a measure. Pages without headings are now one opening block, and a
numbered list inside it is typeset as an index: `01`, `02`, `03` with hairlines.

**`/build/morpheus/` overflowed by 60 px at 320 px.** The chapter grid collapsed to one column, but
the grid item would not shrink below its content: a four-column table set a minimum width of 360.
`.xp-chapter-body` now has `min-width: 0` and scrolls its own overflow, so a wide table scrolls
inside the column instead of pushing the page sideways.

## A mobile menu that did not exist

The experience header had no disclosure at all: at 390 px, six destinations wrapped into two rows.
`AC06k` found it — *menu toggle not visible at 390px* — and the answer was to build one rather than
relax the test. The header now has a `.menu-toggle` with `aria-expanded` and `aria-controls`, a nav
that opens as a panel below 820 px, Escape closing it and returning focus, and the links closing it
when followed. Since six destinations no longer fit beside a wordmark on a phone, that is the
correct behaviour rather than an accommodation.

## Search

Rebuilt in the same shell and typography. Pagefind's own theming variables are set
(`--pagefind-ui-background`, `--pagefind-ui-text`, `--pagefind-ui-primary`, `--pagefind-ui-border`)
rather than overriding its rules, so the input, results and highlights follow the site's palette in
both themes. A `<noscript>` note says search needs JavaScript and points at `/start/`, which does
not.

## Tests

```
PASS AC01  26 routes, one H1 each
PASS AC04  internal links, anchors and assets resolve
PASS AC05  no page-wide horizontal overflow at five widths — 138 page/width combinations
PASS AC06  axe, six pages, both themes — no violations
PASS AC06k skip link first, menu toggles with Escape, theme applies
PASS AC06t theme choice survives crossing templates
PASS V03   identity lab
PASS V04   collector
PASS V05   structure
PASS V06   atlas
PASS V07   motion pause and reduced motion
PASS AC11  search returns results for eight terms
PASS AC13  reading works without JavaScript
PASS AC08  every figure has an alternative
PASS AC10  anchors, revision, status, no duplicate ids
PASS SHOT  screenshots
```

**Sixteen checks pass.**

## What remains

- **V01** — five anchor experiences built; it needs the owner's eye, not more code.
- **V02** — the homepage orbit and the reduced-motion behaviour: built, tested by V07, awaiting review.
- **V16** — the editorial routes: **done in this stage**.
- **The release gate** still refuses: `approved is not true`, allowlist empty. Nothing is pushed or
  published, and the repository is still private and empty.
