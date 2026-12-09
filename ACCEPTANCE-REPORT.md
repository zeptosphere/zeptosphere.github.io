# Acceptance against the Experience v2 criteria

**Branch** `experience-v2` · 9 December 2026
**Package** `ActivePEC-Experience-V2`, `ACCEPTANCE.md`, V01–V18.

Each criterion below states what it asks for, what was done, and the evidence. Where a criterion
ends in *owner review* — V01, V16, and the theme judgement inside V11 — it says so rather than
claiming a pass that only Henk can give.

## Results

| | Criterion | Result |
|---|---|---|
| V01 | Five anchor pages retain distinct prototype compositions | **Built — owner review outstanding** |
| V02 | Homepage links to four working experiences and every navigation section | **PASS** |
| V03 | Identity lab: information and connection change, identity does not; reset restores | **PASS** |
| V04 | Collector: refresh, schedule, disconnect, failure, reset | **PASS** |
| V05 | Structure: edits, proposal validation, activation, release, reset | **PASS** |
| V06 | Atlas: selection, dependencies, source navigation, three views | **PASS** |
| V07 | Motion pause and reduced-motion | **PASS** |
| V08 | The 23 existing routes, anchors, navigation and downloads remain; atlas added to the inventory | **PASS** |
| V09 | Source hashes and downloads unchanged | **PASS** |
| V10 | Two clean builds regenerate the same routes without losing layouts | **PASS** |
| V11 | Theme preference persists across both template families; both themes readable | **PASS for persistence; light theme awaiting the owner's eye** |
| V12 | No overflow at 320, 390, 768 and desktop; controls reachable | **PASS** |
| V13 | Keyboard, focus, contrast, status, accessible names | **PASS** |
| V14 | Content readable without JS; labs declare that they simulate | **PASS** |
| V15 | Root and subpath builds work; search indexes new and existing content | **PASS** |
| V16 | Remaining editorial pages have composition and hierarchy | **Built — owner review outstanding** |
| V17 | No unapproved public exposure or external service | **PASS** |
| V18 | Technical tests still pass; deviations and remaining work disclosed | **PASS** |

## Evidence

**V02** — the homepage offers four experiences: `/start/entities/`, `/start/behaviour/`,
`/start/structure/`, `/architecture/atlas/`. All four return 200, all five navigation destinations
return 200, and there are no `href="#"` placeholders.

**V03–V07** — driven by browser tests, not by inspection:

```
V03  add · switch · disconnect · reset; N-001 constant throughout
V04  refresh collects · disconnect retains state · failure keeps results · clock advances · reset clears
V05  violations refuse activation · one property is not enough · release and reset behave
V06  11 responsibilities · pointer and keyboard selection · dependencies highlighted · source anchors resolve · baseline and two proposed views
V07  pause and resume change animation-play-state; prefers-reduced-motion stops it and hides the control
```

**V08** — 26 routes render with exactly one H1; 23 generated content routes plus the atlas, the
search page and the homepage. Internal links, anchors and assets resolve across 138 page/width
combinations.

**V09** — 68 package files still match `SHA256SUMS`; 9 published downloads are byte-identical to
their source files.

**V10** — two clean builds into separate output directories produce an identical set of 25 routes.

**V11** — `AC06t`: dark chosen on `/build/` holds on `/architecture/`; light chosen there holds on
`/start/manifesto/`; choosing Auto clears the stored key. The palette has no light counterpart in
the prototypes — its accent is the assistant's `#0f6b74` — so the light theme is a proposal, not a
reproduction, and is the one thing in V11 that needs eyes rather than a test.

**V12** — no page-wide horizontal overflow at 320, 375, 390, 768 and 1440. Two places scroll
locally and deliberately: a wide table inside a chapter body, and a code block.

**V13** — axe at WCAG 2.0/2.1 A and AA on six pages in both themes: no violations. Keyboard: the
skip link is the first tab stop, the mobile menu opens and closes with Escape, focus returns to the
control. One genuine defect was found and removed this way: eleven atlas nodes carried an
`aria-label` that did not contain their visible text (WCAG 2.5.3).

**V14** — with JavaScript disabled the home page, the manifesto and the principles remain readable;
each lab carries a written statement that it simulates a scenario rather than demonstrating a live
system.

**V15** — `SITE_BASE=/ActivePEC` produces 25 routes under the subpath, and no internal URL escapes
the base. Search returns results for eight required terms, including terms that only appear in the
new pages.

**V16** — the eleven editorial routes and search now use the experience language: landing pages with
a contents column built from their own headings; essays with a drawing and numbered chapters. The
review pack carries all 25 routes at desktop in both themes and on a phone.

**V17** — loading nine pages produces no request to any host other than the preview server. The
repository has no remote; nothing is pushed; no workflow runs.

**V18** — the full suite is 16 checks; the Morpheus server suite is untouched at 68 passing; the
subpath suite passes; V09's hash check is part of the build itself and refuses to build on a
mismatch.

## What is not done

- **Approval.** The release gate refuses with `approved is not true` and an empty allowlist. No
  push, no Pages build, no DNS change, repository still private and empty.
- **The light theme** was invented here. Five surfaces look right to me in it; Henk has not seen it.
- **Fonts** are system fonts, because the prototypes declare none. Rendering will differ on Windows.
- **Two theme controls** still look different: three buttons on experience pages, Starlight's own
  select on technical pages. They share one stored preference; the visual difference is unresolved
  and is Henk's to rule on.
