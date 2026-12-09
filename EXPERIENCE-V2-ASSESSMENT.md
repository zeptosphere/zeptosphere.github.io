# Experience v2 — what the package asks for

**Assessment of `ActivePEC-Experience-V2.zip` against the current checkout**
9 December 2026 · checkout `master` at `3300888`, working tree clean

## What arrived

| File | Purpose |
|---|---|
| `HERMES-INSTRUCTIONS.md` | Work order: shell, homepage and identity page first, then behaviour, structure, atlas, then the remaining editorial routes |
| `INTEGRATION.md` | Route mapping, preservation constraints, and a warning about the generator |
| `ACCEPTANCE.md` | V01–V18 |
| `prototypes/01–05.html` | The visual and interaction reference — 14–56 KB each, self-contained |
| `previews/*.png` | Renders of four of the five |

All four checksums verify. The prototypes make **no external requests** — no webfonts, no CDN, no
images beyond inline SVG — and use one inline script each, no canvas, no animation library.

## Route mapping

| Prototype | Destination | Kind of integration |
|---|---|---|
| 05 homepage | `/` | replaces the composition of the hand-authored homepage |
| 01 identity | `/start/entities/` | route-specific editorial layout, generated Markdown kept |
| 02 behaviour | `/start/behaviour/` | plus a collector simulation |
| 03 structure | `/start/structure/` | plus a construction workspace |
| 04 architecture | `/architecture/atlas/` | **new route**, outside the generated trees |

## What the prototypes actually look like

Read from the files and from renders of 05, 01 and 04:

- **Midnight field** `#0b1e2a`, turquoise `#45ddcf`, light text `#edf5f5`, hairlines `#31505c`.
- **Typography is the design.** Display headlines at ~100–140 px, tight tracking, sentence case,
  three lines deep; a mono face for eyebrows, labels, figure captions and the "DESIGN STUDY / 01"
  marker; a serif for running text set in a wide two-column block with a bold sans lead-in on the
  left ("A familiar thing. A different idea.").
- **A drawing, not an illustration.** The hero is an orbital entity-space: concentric dashed rings,
  nodes, a labelled centre, drifting satellites — animated, with a "Pause motion" control.
- **Section grammar**: eyebrow in mono caps, oversized statement, then a 40/60 split of bold
  assertion against serif prose. Hairline rules, no cards, no shadows.
- **Labs.** Prototype 01 has four controls over one entity; 02 has a schedule and a failure/recovery
  simulation; 03 a proposal validator; 04 an atlas with three topology views and dependency
  highlighting.

## What this means for the present site

**It is not a reskin.** The current site is a well-set document: 16–52 px type, a 720 px measure, a
serif body, figures and captions. The prototypes are a different class of object — display type at
four times the size, a fixed dark canvas, drawn diagrams, and interactive apparatus. Matching their
"visual rhythm, graphic scale, typography, whitespace and interaction", as the brief requires, means
replacing the editorial layer rather than adjusting it.

What survives untouched: `content-source/` and its hashes, SPEC-5 and every download, the technical
Starlight layer and its anchors, the release gate, the CI and deploy workflows, the search index.

What is replaced: the editorial layout, the token set for editorial pages, the homepage, and the
figure treatment for essay pages.

## Points that need the owner's decision before work starts

1. **Baseline and branch.** The brief asks for an agreed baseline commit and a branch. `master` is
   clean at `3300888`; I propose `experience-v2` from that commit, `master` untouched.
2. **Two visual languages.** Editorial pages become midnight-and-turquoise; technical pages "retain
   their reference layout with restrained shared branding". That is a deliberate split, and it will
   be visible when a reader leaves an essay for SPEC-5.
3. **The light counterpart does not exist yet.** The prototypes are dark-only. A coherent light
   version of this design is new design work — I will produce it, but it is the owner's to approve,
   and it cannot be inferred from the prototypes.
4. **`/architecture/atlas/` as a 24th route.** The 23 content routes stay; the atlas is additional,
   linked from the homepage and from `/architecture/`, which keeps its Starlight layout and anchors.
5. **The labs are simulations.** Each must say so, reset cleanly, announce state changes to assistive
   technology, and honour reduced motion. V03–V05 are tested by driving every control.
6. **Fonts.** The prototypes declare no webfont, so their display face is whatever the system gives.
   The previous licence gap is unresolved: either the owner supplies licensed display/serif/mono
   files, or the design is built on system stacks and reads slightly differently on each machine.

## Effort, in stages that can be reviewed separately

| Stage | Work | Artefact for review |
|---|---|---|
| 1 | `ExperienceShell`, type scale, tokens for the dark canvas, header/footer restyled, motion rules | the shell on one blank page |
| 2 | Homepage (05) — hero orbit, statement sections, links to the four experiences | `/` |
| 3 | Identity page (01) with its four-control lab | `/start/entities/` |
| 4 | Behaviour (02) and structure (03) with their labs | two routes |
| 5 | Architecture atlas (04) as `/architecture/atlas/`, linked both ways | new route |
| 6 | Remaining editorial routes — manifesto as a visual essay, indexes as destinations, research as a notebook, build as a path, about as history | 11 routes |
| 7 | Light counterpart, tests V01–V18, screenshots, report | full set |

Stages 1–3 are the point at which the direction can still be changed cheaply. I would stop there for
your review rather than build all seven and discover the type scale was wrong.

## Risks worth naming

- **The generator.** `scripts/prepare.mjs` rewrites the `start`, `explore`, `build` and `participate`
  trees on every build. Route-specific layouts must therefore live in maintained component code and
  be attached through the generator, not placed inside generated folders. I will add a layout
  registry keyed by route and prove it survives two clean builds (V10).
- **Article bodies inside a designed page.** The identity and behaviour pages need their prose split
  around drawn blocks. Splitting Markdown sources by heading is deterministic and checkable; doing it
  by hand is not, and I will not maintain a second copy of an article in HTML.
- **Accessibility under a dark canvas.** Turquoise on midnight is fine for accents; long body text at
  low contrast is not. Every pairing will be measured before use, and the existing axe checks extended
  to the new components.
- **Animation.** The orbiting hero must pause, must respect reduced motion, and must not run when the
  tab is hidden. The prototype has a pause control; it does not have the rest.

## Recommendation

Take the package, keep the checkout as it is, and let me do stages 1–3 on `experience-v2` — shell,
homepage, identity page — then stop for review. That is the smallest slice that shows whether the
prototype's character survives contact with real content, and it is where the expensive mistakes
would otherwise be made.
