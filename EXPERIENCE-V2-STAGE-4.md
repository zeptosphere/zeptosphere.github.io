# Experience v2 — stage 4: behaviour and structure

**Branch** `experience-v2` · 9 December 2026
**Built:** the two remaining studies, with their labs. **Next:** the architecture atlas (stage 5),
then the eleven remaining editorial routes (stage 6).

Preview: `http://mac-mini:4400/start/behaviour/` and `/start/structure/`.

## The two studies

**Behaviour — `/start/behaviour/`.** A collector that keeps its criteria, its results and a refresh
operation. Four things can be done to it: refresh by hand, advance the clock (which activates it on
a schedule), disconnect the application, and take the external service offline. The point of the
study is that the first two work while the third is true, and that the fourth leaves the stored
state untouched:

```
refresh        → results accumulate on the entity, never in the application
disconnect     → refresh is refused; the stored results stay
service offline→ activation reports FAILED / STATE RETAINED; nothing is lost
advance hour   → scheduled activation with no application connected
reset          → back to 09:00 with an empty ledger
```

**Structure — `/start/structure/`.** Three tasks that begin with a title. The reader adds properties,
then proposes which ones every task must have. The matrix shows where each property exists; the
report names the violations; **activation is refused while any entity fails**. Activating freezes
the requirement — properties that form part of an active contract cannot be removed — and releasing
it leaves the entities exactly as they were.

Both are labelled simulations in three places: the panel note, the ledger heading, and the footer
line under the study.

## What changed since the last report

| Change | Why |
|---|---|
| `ExperienceLab.astro` picks the study by route | one layout, three labs, and the lab is inserted at the marker the chapter pass leaves — HTML order stays reading order |
| Two new hero drawings: `capability` and `structure` | the behaviour page was showing *IDENTITY / N-001*, which is the wrong idea on a page about capability. The capa- bility field draws a diamond at the centre of six nodes and says *ACTIVATED, NOT CONTINUOUS*; the structure field draws a cloud inside a dashed boundary and says *SHAPE FOUND IN USE* |
| The structure workspace is a real table | property × entity × presence, rebuilt from state on every change, so the matrix cannot disagree with the entities |
| Grammars | "1 properties" became "1 property"; the collector's entity label moved inside its box, where the connector no longer crosses it |

## Tests

Two new checks, both driving every control rather than sampling:

```
PASS V04  Collector: refresh, schedule, disconnect, failure, reset
          refresh collects · disconnect retains state · failure keeps results · clock advances · reset clears
PASS V05  Structure: edits, proposal validation, activation, release, reset
          violations refuse activation · one property is not enough · release and reset behave
```

Fifteen checks in total, all passing — the earlier thirteen plus these two.

## Acceptance against ACCEPTANCE.md

| ID | State now |
|---|---|
| V01 | **PARTIAL** — four of the five anchor experiences exist; the atlas is stage 5 |
| V02 | **PASS** — the homepage reaches 01, 02, 03 and the architecture reference |
| V03 | **PASS** — identity lab |
| V04 | **PASS** — collector |
| V05 | **PASS** — structure |
| V06 | NOT RUN — atlas, stage 5 |
| V07 | **PASS** — motion pause and reduced motion |
| V08 | **PASS** — all 23 routes, anchors, navigation and downloads intact |
| V09 | **PASS** — sources and downloads unchanged |
| V10 | **PASS** — the layouts, labs and styles survive a clean build |
| V11 | **PASS** — one theme preference across every template |
| V12 | **PASS** — no overflow at 320, 390, 768, 1440 |
| V13 | **PASS** — axe clean in both themes; every control keyboard reachable and labelled |
| V14 | **PASS** — both studies carry a complete first state in HTML; the labs enhance it |
| V15 | **PASS** — root and subpath builds; search indexes the new pages |
| V16 | NOT RUN — eleven routes remain |
| V17 | **PASS** — no new dependencies, no external requests |
| V18 | **PASS** — suite green |

## Deviations in this stage

1. **The collector's failure is a switch, not a random event.** The prototype toggles "service
   offline"; I kept that, because a reader who cannot reproduce the failure cannot learn from it.
2. **Activation takes 850 ms, as in the prototype.** It is long enough to see the executing state
   and short enough not to feel broken. Reduced motion does not remove it — it is a simulation
   delay, not an animation — but nothing depends on it being seen.
3. **The structure study refuses to delete an entity's last property set down to nothing.** Deleting
   a whole entity is offered; stripping it to no properties at all is only possible by removing
   each property, which the interface allows except for those a contract requires.
4. **No execution trace is claimed.** The collector's events are fiction and the page says so; the
   structure study is a workspace, not a record of one.

## What remains

- **Stage 5** — the atlas at `/architecture/atlas/`: three topology views, dependency highlighting,
  links into the real Starlight anchors. The prototype's inline reference text is a review
  convenience and will not be transcribed; the atlas links to the reference.
- **Stage 6** — eleven routes: manifesto, the two indexes, research, the three case studies, build
  (done as the sample), participate, about, and the architecture landing treatment.
- **Stage 7** — light-mode sign-off, the full V01–V18 run, the release allowlist.
