# A document layer of our own

**Branch** `experience-v2` · 9 December 2026
**What changed:** `@astrojs/starlight` is gone. The six technical documents are generated from the
same construction package as everything else and rendered by a layout of ours.

## Why

The documents were the only part of the publication not on our own pipeline, and the cost showed:

- **six component overrides** — `Header`, `PageFrame`, `PageTitle`, `SiteTitle`, `Search`,
  `ThemeSelect`, `Footer`;
- a **copy of Starlight's page frame**, because its sidebar is `position: fixed` and its title sits
  inside the content column — a full-width masthead only worked with a script measuring it and
  moving the sidebar on every scroll;
- a **post-build pass over the generated HTML**, because Starlight's markdown processor never ran
  the publication's rehype plugin: tables went unwrapped, code blocks were not focusable, and
  internal links were never rebased for a subpath build.

That is not a design, it is a negotiation. And the features we were paying for — versioned docs,
i18n, edit links, a search modal — are not used by a publication of six frozen artefacts whose
source of truth is an external package. Detail and third-party contribution belong on GitHub, not
in a documentation framework.

## What replaced it

**Generation.** `prepare.mjs` now writes the documents to `src/content/documents/<route>/index.md`
with our own frontmatter — title, eyebrow, revision, status, source file, section, order. The
hashes are still checked against `SHA256SUMS` before anything is written.

**Route.** One dynamic route, `src/pages/[...doc].astro`, whose `getStaticPaths` derives the six
URLs from that collection. The URL is the collection id, so a document cannot exist without a page
or a page without a document.

**Layout.** `src/layouts/Document.astro`:
- the publication's header and footer, the same shell as every other page;
- a masthead above the columns — eyebrow, title at display scale, revision / status / source;
- the body in the same prose, at the technical measure, with the publication's own code and table
  styling;
- a contents column on the right, from the document's own headings, marking the reader's position
  as they go;
- the sibling documents of its section, and previous/next across the set.

**Search.** Pagefind used to arrive with the framework. The index is a property of the built HTML,
so `scripts/search-index.mjs` builds it against whatever directory the build wrote — root or
subpath. `pagefind` is now a direct devDependency.

## Defects found by removing it

**The search index silently disappeared** with the framework: the first test run after removal died
waiting for Pagefind's input. Caught by the suite, not by me; the index is now a build step.

**Chromium paints a closed `<details>` differently from how it lays it out.** The contents column
kept its 756px of height and painted nothing, because the content of a closed `<details>` is
rendered through a `::details-content` pseudo-element with `content-visibility: hidden`. Setting
`display` on the `ul` was not enough; the pseudo-element had to be addressed. The column looked
empty for three attempts.

**A code block set the width of the page.** At 320px the document measured 929px wide: a long JSON
token in a table cell, and a `<p>` with an unbreakable path, were sizing the grid track. The track
is `minmax(0, 1fr)`, long words break when they must, and a wide table scrolls inside its own
container.

**Links in prose were distinguished by colour alone** — WCAG 1.4.1. They are underlined now.

**Syntax highlighting fought the palette.** Astro was rendering code in GitHub dark, which put a
foreign dark panel in the middle of a light document. `syntaxHighlight: false`: code is the
publication's monospace on its own panel.

## Verification

```
16 checks pass
subpath build: 25 routes under /ActivePEC, no internal URL escapes the base
six documents at 320px: no page-wide overflow
axe: no violations, both themes
```

## State

**One framework, one pipeline.** 25 routes: 19 publication pages, 6 documents. `@astrojs/starlight`
is out of `package.json`, and with it 172 lines of page frame, seven overrides and a post-build HTML
pass. The delivery package is smaller by those files.

Nothing is published; the release gate still refuses with `approved is not true`.
