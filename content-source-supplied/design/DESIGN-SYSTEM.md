# ActivePEC — Design system

**Active Persistent Entity Computing**  
Draft 0.1 · 9 December 2026  
Status: proposed visual and interaction contract for the publication; not a component specification

## 1. Design intent

A research publication with the exploratory character of a design laboratory. The visual language should make the ideas easier to understand, not make the technology appear more advanced than its evidence supports. Use quiet surfaces, precise typography, generous negative space and meaningful diagrams. Avoid stock AI imagery, neon, gradients, dashboard chrome and ornamental animations.

The governing editorial hierarchy is taken from POSITIONING §12 and WEBSITE-BRIEF §§4–5: ActivePEC; Active Persistent Entity Computing; Computing beyond applications; Identity persists. State evolves. Entities can act. Keep the last phrase exactly as written: behaviour is optional.

## 2. Brand and wordmark

Use a text wordmark `ActivePEC`, in the display sans face, weight 600, tracking −0.035em. No forced uppercase, separating space, italic or contrasting treatment of PEC. At 32px cap the wordmark's surrounding clear space at a minimum of 16px on all sides. In the compact navigation use 24px type with at least 12px clear space. The wordmark links to the homepage; accessible name: ActivePEC home. The expanded name appears in the hero and About page, not necessarily every header. Domain and paths remain lowercase.

A proposed secondary mark consists of a central filled disc and an outer circular boundary with three small satellite nodes. The centre represents identity, the satellites changing aspects. It is not a certification mark or a claim that every entity has three properties. Use a single-colour version for favicon and small sizes; simplify to concentric disc and ring below 24px. No trademark symbol pending clearance.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <circle cx="32" cy="32" r="27" stroke="currentColor" stroke-width="2"/>
  <circle cx="32" cy="32" r="6" fill="currentColor"/>
  <circle cx="32" cy="14" r="3" fill="currentColor"/>
  <circle cx="16" cy="41" r="3" fill="currentColor"/>
  <circle cx="48" cy="41" r="3" fill="currentColor"/>
</svg>
```

This mark is a proposed geometric asset, not a cleared final logo. Use it alongside the name rather than replacing the wordmark at launch.

## 3. Colour

The palette is based on ink, warm paper, slate and muted blue-teal. Light reading surfaces are the default, with a dark introductory hero and optional dark reading theme. Do not assign semantics through red/green contrast; state and evidence distinctions must have text labels and, where useful, shape or line patterns.

| Token | Light | Dark | Purpose |
|---|---|---|---|
| `--surface` | #F8F7F3 | #19272E | Main reading canvas |
| `--panel` | #FFFFFF | #22343D | Raised or grouped content |
| `--ink` | #19272E | #E7EFF1 | Primary text |
| `--muted` | #52636C | #B9C9D1 | Secondary text |
| `--line` | #CED5D5 | #526772 | Decorative separators |
| `--outline` | #647783 | #91A5AE | Meaningful boundaries |
| `--accent` | #176477 | #A9D6E0 | Links, identity, primary action |
| `--on-accent` | #FFFFFF | #19272E | Primary action label |
| `--code-bg` | #EDEFEF | #101C23 | Code background |
| `--focus` | #176477 | #A9D6E0 | Keyboard focus |

Hero always uses the dark palette. Use paper or white for the majority of light-theme reading space. Avoid using accent for entire long paragraphs or each heading. Links in running prose are underlined; navigation current state has a visible underline or side rule plus `aria-current`. Decorative lines need not meet meaningful boundary contrast; controls do.

## 4. Typography

Proposed font stack: Inter for display, navigation and technical reading; Source Serif 4 for editorial essays; IBM Plex Mono for code and identifiers. All are optional self-hosted assets: obtain and retain the actual redistribution licences before packaging. Use system fallbacks until approved, never fetch a third-party font at runtime by default.

| Role | Size / line height | Weight |
|---|---|---|
| Hero headline | clamp(2.5rem, 5vw, 4.5rem) / 1.08 | 600 sans |
| Editorial H1 | clamp(2rem, 4vw, 3.25rem) / 1.14 | 600 sans |
| Technical H1 | clamp(1.875rem, 3vw, 2.75rem) / 1.18 | 600 sans |
| H2 | 1.75rem / 1.25 | 600 sans |
| H3 | 1.25rem / 1.35 | 600 sans |
| Editorial body | 1.1875rem / 1.7 | 400 serif |
| Technical body | 1rem / 1.65 | 400 sans |
| Navigation | .9375rem / 1.4 | 500 sans |
| Caption / metadata | .875rem / 1.5 | 400 sans |
| Code | .875rem / 1.65 | 400 mono |

Base browser font 100%, not fixed pixels. Limit editorial text to approximately 68 characters per line and technical prose to 80. Do not justify paragraphs. Use semantic heading order, not a visual size to imply document hierarchy. Preserve mathematical notation and exact technical identifiers. Provide locally scrollable code and tables, not page-wide overflow. Long identifiers may wrap in prose but exact copy operations must retain original bytes.

## 5. Spacing and composition

Use a 4px base grid: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px. Page gutter 20px on narrow screens, 32px at tablet, 48px at desktop. Global content maximum 1440px including gutters. Editorial reading column 720px maximum; wide illustrations up to 1120px. Technical central column maximum 880px; sidebar 240px; outline 192px; gaps 32px. Hero split 55/45 text and illustration when width permits. Section padding 64px narrow, 96px wide. Paragraph gap 1em; heading above 1.8em, below .6em. Card radius 6px, control radius 4px; no default elevation shadows. Use thin rules and layout separation rather than putting every paragraph in a card.

## 6. Layouts and navigation

Use the five destinations in WEBSITE-BRIEF §4, with search and repository link as utilities. No dead links, and no fabricated contribution channel. The brand links home. Header height minimum 64px; desktop may be sticky only if it does not obscure keyboard focus or section anchors. Mobile menu opens a labelled disclosure with keyboard operation and a close control; return focus to opener on close. Include skip-to-content link. Footer: project status, glossary, source, publication history and licensing when established.

| Viewport | Editorial layout | Technical layout |
|---|---|---|
| 320–767px | Single column; hero graphic below text | Single column; navigation and outline disclosures |
| 768–1023px | Single reading column; wide figures | Central reading column; navigation disclosure |
| 1024–1279px | Split hero if content fits | Sidebar and content; outline disclosure |
| 1280px+ | Split hero; 3-column example grid | Sidebar, content and outline when widths permit |

Breakpoints are starting values; if content does not fit, collapse earlier. At 1280px three columns leave roughly 688px for content after gutters and gaps. At 200% zoom use narrower layout naturally; verify reflow at 320 CSS px. Keep DOM reading order independent of visual grid.

### Homepage

1. Brand and navigation.
2. Dark hero: expanded name, headline, brief-approved paragraph, primary Start here and secondary Explore the architecture links, identity-through-time illustration.
3. Light section: A different starting point, with paired organizing-model diagram and its qualification.
4. Three examples: note, collector, reconstruction; one editorial image/diagram each where meaningful, title, short description, contextual link.
5. Evidence and limits: single-server experimental scope, links only to available reports.
6. Architecture and Build pathways.
7. Invitation and footer.

### Editorial article

Breadcrumb where useful, category label, H1, short standfirst, article body, diagrams and captions, related reading and previous/next sequence. No persistent technical sidebar. Use wide figures sparingly. Do not turn the manifesto into a marketing landing page. Date and revision may be small but visible.

### Technical document

Breadcrumb, H1, revision/status, source download, optional evidence note, section navigation, body, outline and related documents. Stable heading IDs; explicit anchors for P01–P10 and A01–A10. Keep version identifiers visible and in contract routes. Raw Markdown and associated approved evidence artefacts remain available independently of HTML. Preserve exact normative text, including examples, HTTP headers and code; a design choice must never alter SPEC-5. Use scroll margin for anchors; copy-link control has accessible label. No generated summaries inside the normative document body.

## 7. A graphical vocabulary of entities

The diagrams should be recognizable across the publication. They are explanatory abstractions, not prescribed object schemas. The conceptual source is PRINCIPLES §2, P01–P09, GLOSSARY and ActivePEC-ARCHITECTURE §§3–8. A diagram should state which aspect it explains and what it omits.

| Concept | Visual encoding | Rule |
|---|---|---|
| Entity | Circular boundary | Label if multiple entities appear; boundary is not storage or a process |
| Identity | Filled central disc | Keep same label and disc across time for same identity |
| State | Small square or rounded rectangle | Use labelled values or count only if meaningful |
| Behaviour | Small outlined diamond | Optional; label capability, not intelligence |
| Relationship | Solid line between entities | Add direction only if relationship is directional |
| Activation | Dashed arrow labelled with trigger | Show initiation, not continuous execution |
| Participant | Rounded rectangle outside space | Human, application, program or AI identified by label |
| Entity space | Large thin dashed rounded enclosure | Logical boundary, not necessarily one server |
| Object representation | Rectangular document shape | Label representation; dashed association to entity |
| Authority boundary | Double line or explicitly labelled boundary | Do not imply implemented isolation without evidence |
| Time | Horizontal arrow with labelled moments | No implied continuous sampling or full retained history |
| Proposed capability | Dashed outline plus text 'Proposed' | Never rely on colour alone |

Use dark/light palette tokens, 1.5–2px meaningful strokes at a 640px viewBox, no tiny text below effective 14px at normal display; simplify or reflow on mobile. Arrowheads and legend must survive monochrome. Avoid radial diagrams implying that central identity is a physical storage location. No network graph without an explanatory question.

### Hero figure: continuity through change

Three or four snapshots of the same entity labelled E at t0, t1, t2 and optionally t3. Fixed central disc; changing state squares, optional behaviour diamond, and relationship markers only when explained. A horizontal time arrow under the snapshots. On narrow screens reflow to a vertical sequence or show three snapshots with readable labels. Caption: “One identity, changing state and capabilities. An illustration, not a stored revision history.” Accessible description states the same identity is shown at successive times with changed properties and optional behaviour. Do not use the number of satellites as an implied quantity of intelligence.

### Comparative figure: two organizing models

Left: three application boxes with collections inside. Right: three participants above a common entity space with distinct entities and authorized interaction links. Caption explicitly states that conventional applications can also share information; this is a difference of architectural emphasis. On mobile stack the panels and retain their headings. Neither panel is labelled good or bad.

### Technical figure: activation

```mermaid
flowchart LR
    T[Event or request] --> X[Execution environment]
    E[Entity] --> B[Optional behaviour]
    B --> X
    G[Authority and limits] -. governs .-> X
    X --> R[Result or failure]
```

Use conventional flowcharts for processes rather than forcing the entity symbol into every figure. Keep existing Mermaid source untouched in normative materials. Render with controlled theme and safe configuration, and include textual equivalents; if a diagram cannot render, show its source or accessible alternative and flag the build issue.

## 8. Components

| Component | Behaviour and appearance |
|---|---|
| Primary action | Solid accent, contrasting label, 44px minimum height; navigation uses an anchor |
| Secondary action | Underlined text or outlined link; no competing visual weight |
| Text link | Underlined in prose, clear visited treatment without loss of contrast |
| Example teaser | Title, short summary and contextual link; no nested interactive controls |
| Status label | Plain text: Draft, Experimental, Proposed, Reported result, Verified within stated scope; only use when supported |
| Evidence note | Thin left rule and explicit heading; state scope and evidence source, not a promotional badge |
| Code block | Mono, local scroll, copy button with feedback; language label optional |
| Table | Semantic header cells, caption where needed, horizontal scroll region if necessary |
| Figure | SVG/Mermaid, caption and equivalent description; no decorative frame by default |
| Search | Labelled search field, keyboard-accessible results with section, title and excerpt; empty and failure states |
| Theme control | System / Light / Dark, explicit labels; no mandatory account or network request |
| Document metadata | Revision, status, date and source links; visible on technical pages |

Controls need hover, focus-visible, active and disabled states where applicable. Use at least 44px targets for primary navigation and controls; inline links can follow normal text flow. Focus indicator 2px solid focus token with 3px offset. Use buttons for actions and anchors for navigation. Do not add a control before its action is implemented.

## 9. Accessibility and motion

Target WCAG 2.2 AA as in WEBSITE-BRIEF W04; verify before claiming compliance. Keyboard access to all navigation, search and controls. Visible focus; meaningful headings and landmarks; correct labels and expanded states; no hover-only content. Text contrast target 4.5:1 for normal text and 3:1 for large text and meaningful non-text controls. Test both themes, forced colours and monochrome, including red-green colour-vision deficiency. Captions should convey the explanatory point, alternative text the content, and long complex diagrams get an adjacent description. Decorative graphics hidden from assistive technology. Do not convey evidence status by hue.

Motion defaults to none for diagrams. Optional transitions 120–180ms opacity or colour only, no parallax, auto-play or looping animation. Respect prefers-reduced-motion by removing nonessential transitions. The hero remains informative without scripts. Local search may need JavaScript; document reading and navigation must not.

## 10. CSS implementation starter

```css
:root {
  color-scheme: light;
  --surface: #F8F7F3; --panel: #FFFFFF; --ink: #19272E;
  --muted: #52636C; --line: #CED5D5; --outline: #647783;
  --accent: #176477; --on-accent: #FFFFFF; --code-bg: #EDEFEF;
  --focus: #176477;
  --sans: Inter, system-ui, sans-serif;
  --serif: 'Source Serif 4', Georgia, serif;
  --mono: 'IBM Plex Mono', ui-monospace, monospace;
  --gutter: clamp(20px, 4vw, 48px);
}
[data-theme='dark'], .hero {
  color-scheme: dark;
  --surface: #19272E; --panel: #22343D; --ink: #E7EFF1;
  --muted: #B9C9D1; --line: #526772; --outline: #91A5AE;
  --accent: #A9D6E0; --on-accent: #19272E; --code-bg: #101C23;
  --focus: #A9D6E0;
}
body { margin: 0; background: var(--surface); color: var(--ink); font: 1rem/1.65 var(--sans); }
.hero { background: var(--surface); color: var(--ink); }
.shell { max-width: 1440px; margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }
.editorial-prose { max-width: 720px; margin-inline: auto; font: 1.1875rem/1.7 var(--serif); }
.technical-prose { max-width: 880px; min-width: 0; }
:where(h1,h2,h3) { font-family: var(--sans); line-height: 1.2; }
a { color: var(--accent); text-underline-offset: .18em; }
:focus-visible { outline: 2px solid var(--focus); outline-offset: 3px; }
pre, .table-scroll { overflow-x: auto; max-width: 100%; }
pre { background: var(--code-bg); padding: 16px; font: .875rem/1.65 var(--mono); }
img, svg { max-width: 100%; height: auto; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; } }
```

Starter only, not production CSS. Resolve system theme to the explicit data-theme value (with no-JS CSS media fallback), implement typography sizes and layouts above, and check nested theme scopes and focus. Self-host approved font files with font-display: swap. Use semantic HTML before adding framework components.

## 11. Handover and acceptance

Hermes should implement a staging specimen before building the full site: homepage, one editorial article (manifesto), one architecture page and one frozen technical contract page. Include a component specimen page on staging only. Use actual content rather than lorem ipsum. Provide desktop and mobile captures, report contrast and keyboard checks, and document deviations. Select the static generator after demonstrating both page templates, source integrity, local search and diagram support. Do not publish without approval.

| ID | Acceptance condition |
|---|---|
| DS01 | Exact wordmark case, expanded name and message hierarchy; five navigation labels from brief |
| DS02 | Light/dark token implementation; normal text and controls pass contrast checks in context |
| DS03 | Editorial and technical layouts recognizable, usable at 320, 768, 1024, 1440 CSS px and 200% zoom |
| DS04 | Hero and comparative figures preserve semantics, labels, accessible alternatives and monochrome legibility |
| DS05 | Keyboard focus, menu, search, theme and source links work; no inert controls |
| DS06 | No page-level horizontal overflow; wide code/tables locally scrollable |
| DS07 | Source contract hash matches approved input; status and revision visible; stable anchors |
| DS08 | Reduced motion, system preference and no-JS reading verified |
| DS09 | Font and asset licences documented; no unapproved external calls or trackers |
| DS10 | Owner approves actual staging visuals and records any design changes |

These complement W01–W12 in WEBSITE-BRIEF §13. Automated tests are useful but do not replace manual review. Capture exact browser versions and viewport sizes, and report failures, not just passes.

## 12. Source basis and outstanding decisions

Direct source basis: WEBSITE-BRIEF §§2, 4–5, 8, 11, 13–15; POSITIONING §12; PRINCIPLES §2; GLOSSARY §§2, 4–7; ActivePEC-ARCHITECTURE §§3–5. The typography, palette, mark, dimensions, layout breakpoints, graphical encoding, CSS and design acceptance criteria are proposed new design decisions. Existing documents and software contracts are unchanged. Font redistribution, logo clearance, actual rendering, WCAG verification, generator and deployment remain open. The next phase is an implementation specification, approved content inventory, source assets and a single Hermes handover package. No public deployment is authorized by this document.
