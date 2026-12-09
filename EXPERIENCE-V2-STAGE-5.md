# Experience v2 — stage 5: the architecture atlas

**Branch** `experience-v2` · commit `9cc7faa` · 9 December 2026
**Route** `/architecture/atlas/` — a new page, outside the generated trees and outside the 23 content
routes. It is reached from the sidebar of the technical section and from portal 04 on the homepage.

## What the atlas is

Eleven **responsibilities** an ActivePEC environment has to hold — not components, not classes:

```
Participants → Interaction interface → Persistent entities
   ├ Resolution        ├ Execution        ├ Coordination
   ├ Lifecycle         ├ Governance       ├ Evolution
   └ Recovery & interchange            External services
```

Selecting one highlights its dependencies, dims everything unrelated, and fills the panel with the
three things a reader needs: what the responsibility is for, **what the experimental implementation
already does**, and **what the section leaves open**. Every entry links to the section of
`/architecture/` it came from, and the test resolves each link and checks the anchor exists.

That link is the reason the atlas is not a copy. The prototype carried the reference text inline;
here the atlas points at the document, so there is one statement of each claim and no drift.

## Three deployment arrangements

| View | Label | What it says |
|---|---|---|
| Single-server space | **Baseline** | what exists now: one server sustaining the logical environment and its local state |
| One logical space, multiple servers | **Proposed** | placement, write conflicts, execution ownership, event routing and recovery remain open; no replication algorithm chosen |
| Distinct spaces, negotiated interaction | **Proposed** | separately governed spaces interacting through negotiated interfaces; no federation protocol chosen |

Two of the three are proposals and are labelled as such in the interface, not only in the text.

## Interaction

- **Pointer and keyboard**: each responsibility is a `role="button"` with `tabindex="0"`, Enter or
  Space selects it, and focus follows a selection made that way.
- **Acknowledgement**: `aria-pressed` tracks the selection; the panel is updated in place.
- **Tabs**: real `role="tablist"` with arrow-key navigation, `aria-selected`, and panels that are
  hidden rather than merely covered.
- **No JavaScript**: the map, the edges, the default selection, its panel and all three views are in
  the HTML. The script changes classes and text, and adds nothing that was not there.

One defect worth recording: the eleven nodes initially carried an `aria-label` of
`"Persistent entities: Identity / state / relationships"`. The visible text is the same two strings
concatenated without the colon, and axe flagged **eleven WCAG 2.5.3 failures** — the label must
contain the visible text, and a punctuation difference is enough to fail it. The label is gone; the
visible text is the accessible name.

## Tests

```
PASS V06  Atlas: selection, dependency highlighting, three views, source links
```

It drives the map by pointer and by keyboard, counts the highlighted edges, resolves the source
link and checks the anchor on the target page, switches views and asserts which panel is visible.

**Sixteen checks pass**, and the atlas is axe-clean in both themes.

## Acceptance

V01 now stands at **four of five** anchor experiences — the atlas is the fifth and is done; the
criterion waits only on the owner's visual review. V06 **PASS**. Everything else is unchanged from
stage 4: V08–V15 pass, V16 (the remaining editorial routes) is stage 6.

## What stage 6 has to do

Eleven routes still wear the previous editorial layout:

```
/start/            the reading sequence, as a curated destination
/start/manifesto/  as a visual essay, with the two organizing models given the full field
/start/ai/         an inquiry into what remains after a session
/explore/          a destination index
/explore/notes/    }  annotated experimental records, with their evidence status
/explore/collector/}  kept visible and never upgraded
/explore/reconstruction/
/explore/research/ a notebook of open questions, A01–A10 anchored
/participate/      an invitation, not a funnel
/participate/about/ history and scope
/search/           restyled to the same language
```

Each gets a treatment that serves its content — the same shell, tokens and type, but different
composition — and each keeps its source text, anchors and links intact.
