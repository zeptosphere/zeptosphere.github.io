# Experience v2 — stage 7: the technical layer, aligned

**Branch** `experience-v2` · 9 December 2026
**Scope:** the six Starlight documents now share the publication's palette, type and chrome. That
was the last visible inconsistency: two headers, two theme controls and two palettes on one site.

## What changed

**The palette.** The technical layer had its own colours — cream `#F8F7F3` and slate `#19272E` — with
the same shape as the experience tokens and nothing else in common. Starlight's own variables now
carry the experience values: midnight `#0b1e2a`, panel `#142f3c`, turquoise `#45ddcf`, and the
proposed light counterpart `#f6f5f1` / `#0f6b74`.

**The chrome.** Four Starlight components are overridden:

- **`SiteTitle`** — the two-tone wordmark, `Active` + `PEC` in the accent, instead of plain text.
- **`Search`** — a link to `/search/`, not a second search overlay with its own styling. There is
  one search in this publication.
- **`ThemeSelect`** — the same three-button control as every other page, writing the same
  `starlight-theme` key. The dropdown is gone; a reader no longer meets two different controls for
  one setting.
- **`Footer`** — the publication's footer, with Starlight's previous/next pagination kept above it.

**The navigation.** The selected page was a filled accent pill, which put the label on top of its own
background. It is now the same mark the experience navigation uses: the text in ink, an accent rule
under it. Sidebar groups and the outline are labelled in mono, uppercase, with hairlines between.

**What was kept, deliberately.** The document structure is Starlight's: sidebar, outline, heading
anchors, pagination, the revision and status bar. Technical body text stays sans at 80 characters;
the essays stay serif at 68. Two reading modes, one publication.

## Three defects this stage exposed

**The publication's rehype plugin never ran on the technical documents.** Starlight builds its docs
through its own markdown processor, so tables were not wrapped, code blocks had no `tabindex`, and
internal links were not rebased for a subpath build. Nothing had noticed, because the tests checked
rendered pages and the affected markup happened to be correct enough. Fixed with a post-build pass
(`scripts/postprocess-docs.mjs`) that does the same three transformations on the generated HTML and
**refuses to run if a table nests** — the assumption it depends on is checked, not assumed. On this
build: 6 documents, 49 tables wrapped, 60 code blocks made focusable.

**Starlight's tables are their own scroll container.** `display: block; overflow: auto` on `table`
means the table scrolls itself and cannot be reached by keyboard; wrapping it made the wrapper
correct and left the table still flagged. The table is now `display: table` inside a focusable
`.table-scroll`. Axe found this twice before it was right.

**`AC06t` was testing the dropdown that no longer exists.** The test drove `select` inside
`starlight-theme-select`; it now clicks the shared control, and asserts that the control is present
on the technical page rather than assuming Starlight's markup.

## Verification

```
16 checks pass
subpath build: 25 routes under /ActivePEC, no internal URL escapes the base
axe: no violations on /architecture/, both themes, after the fixes
```

## State

Nineteen pages and six documents, one palette, one header, one footer, one theme control.
Nothing published; the release gate still refuses with `approved is not true`.
