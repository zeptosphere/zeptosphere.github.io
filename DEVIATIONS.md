# Deviations and decisions

Every place where the implementation departs from the construction package, with the reason and
what it costs. Nothing here is a silent fix. Ordered by why it matters.

## 1. The code-block component is Starlight's own, not Expressive Code

**What the package asks for.** A code block: "Mono, local scroll, copy button with feedback"
(DESIGN-SYSTEM §8), inside the technical template.

**What was found.** Starlight 0.43 wraps each code block in a `<figure class="frame">` provided by
Expressive Code. On the SPEC-5 page five of those blocks scroll horizontally, and the scrolling
`<pre>` is not keyboard reachable — an automated scan reports
`scrollable-region-focusable` (WCAG 2.1.1) five times, in both themes.

**Decision.** Expressive Code is disabled (`expressiveCode: false`). Code blocks are rendered as
plain `<pre><code>`, and the rehype plugin gives every `<pre>` `tabindex="0"` so a keyboard user can
scroll it. The scan is then clean.

**Cost.** No copy button, and no language badge. A copy control is a JavaScript enhancement over
content that already works without it; it is left for the owner to approve or reject as a follow-up
rather than added unrequested.

## 2. Fonts are system fallbacks; no font files are shipped

The design system names Inter, Source Serif 4 and IBM Plex Mono as *optional self-hosted assets*
and requires that the redistribution licences be obtained and retained **before packaging**, and
that no third-party font be fetched at runtime. The package contains no font files and no licences.

**Decision.** The stacks in `src/styles/tokens.css` name the proposed families first and fall back
to the platform's system sans, serif and mono. Nothing is fetched.
**Cost.** The typography is close but not identical to the intent; DS09 (font licences) is
unresolved and is reported as NOT TESTED, not passed.

## 3. Diagrams carry a derived description, not an authored caption

The package supplies 71 unique Mermaid diagrams and no caption or alternative text for any of them.

**Decision.** Each is rendered at build time to static SVG, in a light and a dark variant
(`scripts/render-diagrams.mjs`, mermaid-cli 12.2.0, pinned, driven by the local Chrome; no remote
rendering and no browser-side Mermaid). The `alt` text is derived from the diagram's own node labels
in reading order — for example *"Event or request → Execution environment → Entity → Optional
behaviour → Result or failure"*. The exact Mermaid source is shown in a disclosure under the
diagram, so the structure is readable as text and nothing is lost from the HTML.

**Cost.** A derived label list is a weaker description than a written sentence. It is honest about
what it is, and it can be replaced diagram by diagram when captions are written. This is a
deviation from DS04/AC08's "caption" and is listed in the report as such.

## 4. Illustrations: one string, used as the caption

Each supplied illustration has one descriptive sentence. It is rendered as the figure's
`<figcaption>`, and the image itself carries `alt=""` so a screen reader announces the description
once rather than twice. A separate caption and alt text were not supplied and were not invented.

## 5. `<path:oid>` is escaped in the rendered page, not edited in the source

The SPEC-5 route table contains `/objects/<path:oid>`. CommonMark reads `<scheme:rest>` as an
autolink and turned it into `<a href="path:oid">` — a link to nowhere, and a broken link in the
crawl. The generator escapes the angle brackets (`&lt;path:oid&gt;`), so the parameter name renders
as the literal text the contract means.

**The source file is untouched**; the downloadable Markdown still contains `<path:oid>` exactly.

## 6. One new utility route: `/search/`

The 23 content routes are the package's. Search is required by W08 and AC11, Starlight's built-in
search lives inside the docs shell, and the editorial pages need the same index. `/search/` is a
utility page over the Pagefind index that Starlight builds for the whole output (25 HTML files,
editorial pages included). It is not a 24th content route and does not appear in the navigation.

Search needs JavaScript; a `<noscript>` block says so and points at the Start here sequence. Every
page remains readable without script — that is tested (AC13).

## 7. `POSITIONING.md` is published as a download, not a page

The foundational documents cross-reference `POSITIONING.md`, which has no route in the 23-route map
and is not among the pages the brief lists as publishable. Rather than break the reference or
invent a page, the file is published byte-identically at
`/downloads/foundations/POSITIONING.md` and the cross-references point there.

## 8. Cross-references are mapped at build time

The sources link to each other by file name (`PRINCIPLES.md`, `GLOSSARY.md`, `MANIFESTO.md`,
`Morpheus-SPEC-5.md`, `DESIGN.md`, `ARCHITECTURE.md`). The generator maps each name to the route —
or the download — where that document actually lives, per source document (`ARCHITECTURE.md` means
the system architecture inside the foundations and the component architecture inside the Morpheus
documents). **No source file is modified.**

## 9. Frame and framework choices

| Choice | Value | Why |
|---|---|---|
| Node | 26.8.2 (local), 22 (CI) | the local machine's runtime; CI pinned to an LTS |
| Astro | 7.4.14 | current release at construction |
| Starlight | 0.43.2 | matching Starlight for Astro 7 |
| `@astrojs/markdown-remark` | added | Astro 7's default Markdown processor does not run remark/rehype plugins; this restores the pipeline the implementation needs for figures, base paths and static Mermaid |
| mermaid-cli | 12.2.0 | build-time diagram rendering, pinned |
| Pagefind | built by Starlight | one index over editorial and technical pages |

## 10. Search button label

Starlight's search button shows a keyboard hint (`⌘K`) that its accessible name ("Search") does not
contain, which fails WCAG 2.5.3 *Label in name*. The hint is hidden by CSS; the shortcut still
works. A visible hint would need the accessible name to include it, which is a Starlight change, not
a site change.

## 11. New connective copy

The package supplies the homepage wireframe and the hero copy, but not the connective paragraphs,
the page descriptions, or the footer wording. These were written from the foundational documents
and are listed here so they can be reviewed as editorial additions:

- homepage: the *A different starting point* paragraph, the three example blurbs, the evidence
  section, the *Two ways in* cards and their descriptions;
- page descriptions for the eleven pages whose source carries no `description` frontmatter
  (`scripts/prepare.mjs`, `DESCRIPTIONS`);
- footer headings and status lines.

No claim of capability, adoption, benchmark or readiness was added.

## 12. Not established, and therefore not claimed

- **Conformance**: SPEC-5 is presented as a candidate contract, with the revision, its status and
  the uncertainty register beside it. The 57/58 figure is not published anywhere on the site: it is
  a reported result of one reconstruction run, and the judging profile and logs remain absent.
- **Repository link**: omitted from the header and footer, because no public repository exists. A
  link to a private repository would be a dead end for every reader.
- **Contact and contribution channels**: none are advertised; the Participate page says so in its
  own words, which is what the source already said.
- **Licensing**: stated as not yet decided, in the footer.
- **Logo clearance**: the supplied mark is used unmodified as the favicon; no trademark claim is
  made.

## 13. Two theme controls, one stored preference

Editorial pages carry a three-button control (Auto · Light · Dark). Technical pages carry
Starlight's own select, because replacing it means replacing a framework component whose behaviour
(keyboard, icon states, system-scheme listener) is already correct. They are different controls
over the same stored value — `starlight-theme`, with `light`, `dark`, or an empty string for Auto —
so a choice made in one place holds in the other, which is what the earlier, per-template keys got
wrong. Unifying the control itself is a design decision for the owner: replace Starlight's select
with the segmented control, or bring the segmented control into line with the select.

## 14. One editorial page has been edited since delivery, through Morpheus

**What changed.** `editorial/start/index.md` — the opening of *Start here*. The single paragraph under
*A different starting point* was replaced by eight paragraphs explaining persistent entity computing
before the five essays are listed.

**Where it came from.** The owner edited the document in the object space, as Morpheus object
`documents/start`, version 8, on 2026-12-10 at 11:24 UTC, and queued it for publication. The body
was taken from that object verbatim and written to the source file; nothing was retyped.

**Hashes.** Delivered `338b39e0f34384c5…`, as published `a3850a562e740689…`, recorded in `content-source/SHA256SUMS`.

**Why the manifest is updated rather than left failing.** `SHA256SUMS` proves the construction
package is what arrived. Once the owner edits content, that proof would either block every build or
become a permanently red check. It is kept as the record of *what is published*, and the edit is
recorded here with its object id and version, which is the trace a hash alone cannot carry.

**Later edits, same route.** `editorial/start/manifesto.md` (object `documents/start-manifesto`, version 5),
`technical/morpheus/DESIGN.md` (`documents/build-morpheus-design`, version 6) and
`technical/morpheus/Morpheus-SPEC-5.md` (`documents/build-morpheus-spec-5`, version 5) were queued and
published on 2026-12-10 at 15:06 UTC. Their hashes in `content-source/SHA256SUMS` were updated in the same
commit. The manifest therefore records what is published; this section records why each file differs from
the package as delivered.

**The architecture page was replaced wholesale, 11 December 2026.** `foundations/ActivePEC-ARCHITECTURE.md` is now
the owner's revised document, `documents/architecture` version 7 with nine sections, taken verbatim from the text he
supplied. The fifteen sections of the earlier draft are gone with it. Hash: `d476b499075c…` → `f0523b101b18…`.

The six diagrams the document proposes are not yet in the text: the owner is drawing them, and they will be inserted
at the places it names (§2.2, start of §3, §4.2, §5.1, §6.4, §7.1) when the images arrive.

**A new page was added to the publication, 12 December 2026.** *The unfinished journey of digitisation* is published at
`/start/journey/` from `editorial/start/journey.md`, written by the owner. It is a route the construction package did not
contain, so `ROUTES.json` gained an entry (hash `14b9cea1d80e…` → `7c95a072da5d…`) and the page takes its place in
the Start here section and its reading sequence.

**Two more routes the package did not contain, 12 December 2026.** `/start/active-entities/` (*Bringing intelligence
closer to information*, the APE and proximity argument) and `/participate/origins/` (*Grounded in experience*, in the
owner's own words) are published from `editorial/`, each with its own object in the space. `ROUTES.json` gained both
entries, the reading sequences were extended, and the home page's second and fourth sections now lead to them.

**And a third, 12 December 2026.** `/start/ambition/` (*Beyond organisational boundaries*) carries the argument for an
architecture that works across independent organisations, with the ecosystem plate from the home page. It sits between
the proposition and the essay on identity in the Start here sequence.

**The Explore section was replaced, 12 December 2026.** The landing page now introduces six chapters —
principles, active persistent entities, the entity space, shared authority, intelligence, and the possibilities — each
written by the owner and published from `editorial/explore/`. `ROUTES.json` gained six entries and the Explore reading
sequence was re-cut.

The four earlier Explore pages (notes, collector, reconstruction, research) remain published because Build and
Participate cite them, but they are filed under **Case studies** and no longer sit in the Explore sequence. They can be
retired when those citations are rewritten.
