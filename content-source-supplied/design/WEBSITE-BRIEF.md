# ActivePEC — Website brief

**Active Persistent Entity Computing**  
Draft 0.1 · 9 December 2026  
Status: proposed publication and editorial brief; not a component specification

> Computing beyond applications.
>
> Identity persists. State evolves. Entities can act.

## 1. Purpose

The website is the public home of ActivePEC: an open technology initiative investigating persistent digital entities as the primary organizing units of a computational environment. It is not a sales site for Morpheus, a directory of AI tools or a documentation portal that assumes visitors already understand the technology.

Its task is to turn curiosity into understanding, understanding into experimentation, and experimentation into meaningful participation. A visitor should be able to leave with a useful idea even if they never install software. An implementer should be able to obtain an exact version of a contract and its judgment profile without having to read the public narrative.

The intended canonical origin is `https://activepec.org/`, conditional on domain registration and deployment. The site should be generated from version-controlled documents. The published pages are a reading experience; the repository retains the authoritative source artefacts. A future commercial organization is outside this brief.

## 2. Editorial proposition and boundaries

The homepage begins with a shift of emphasis: applications are ways to interact with digital things, rather than necessarily the places that define their existence. A note, observation, project or computational capability can be an entity. Its technical representation is an object. It can persist, evolve, relate to other entities and optionally carry or reference executable behaviour.

The site should convey the project as an investigation supported by working prototypes and engineering experiments, not as a finished answer. Existing databases, linked data, persistent object systems, actor systems and agent frameworks are relevant precedents or complementary technologies. Claims of novelty require evidence and comparative research.

| Communicate | Avoid |
|---|---|
| A different organizing model | All existing applications are obsolete |
| Persistence beyond participating applications | Entities are immortal or always available |
| Optional executable behaviour | Every entity is autonomous or intelligent |
| Incremental discovery of useful structure | Schemas and semantics are unnecessary |
| AI can participate in a durable environment | ActivePEC requires a particular AI model |
| Independent reconstruction in a tested domain | AI has proved exhaustive specification completeness |
| An open technology initiative | An adopted industry standard or a secure production service |

Use the vocabulary in `GLOSSARY.md`. Use British English (behaviour, modelling, organization as in the existing drafts); preserve exact wire names and source quotations. Do not silently substitute entity for object in technical identifiers. Use ActivePEC consistently as the initiative name, PEC as the underlying approach, and lowercase domain paths. Introduce PES and PAES only where the technical distinction is useful.

## 3. Audience journeys

The website has three reading depths, not three separate sites.

```mermaid
flowchart TD
    H[Homepage] --> S[Discover: Start here]
    H --> X[Explore: experiments and questions]
    H --> A[Understand: principles and architecture]
    H --> B[Build: contracts and implementations]
    S --> X
    S --> A
    X --> A
    A --> B
    X --> P[Participate]
    B --> P
    S --> P
```

Visitors can enter directly at any page. A technical reader must not be forced through the manifesto; a non-technical reader must not be forced through an API contract.

| Audience | First useful page | Desired next action |
|---|---|---|
| Curious reader | Start here | Read an example and understand the proposition |
| Domain expert or application designer | Explore | Identify a useful entity model or propose an experiment |
| Architect | Architecture overview | Follow a principle to a design consequence and an open question |
| AI practitioner | AI participation essay | Examine an entity-creation or reconstruction experiment |
| Implementer | Build | Obtain a pinned specification and matching test profile |
| Researcher | Research questions | Examine prior evidence and propose a falsifiable investigation |
| Potential contributor | Participate | Find a concrete contribution route, not necessarily coding |

## 4. Information architecture

Five primary navigation destinations: **Start here · Explore · Architecture · Build · Participate**. The brand links to the homepage. Search and repository links are utilities, not additional top-level editorial sections. Use the same navigation labels on mobile and desktop. The footer exposes the glossary, project status, publication history, source repository and licensing information when available.

| Route (proposed) | Page | Purpose |
|---|---|---|
| `/` | Home | Proposition, evidence and routes into the site |
| `/start/` | Start here | Guided reading sequence |
| `/start/manifesto/` | Computing beyond applications | Existing manifesto, rendered as an essay |
| `/start/entities/` | Things that endure | Identity, persistence and representation |
| `/start/behaviour/` | When information can do something | Optional behaviour and activation |
| `/start/structure/` | Structure through use | Emergence and shared contracts |
| `/start/ai/` | A place for artificial intelligence | AI as participant, not foundation |
| `/explore/` | Explore | Examples, experiments and research |
| `/explore/notes/` | A note beyond its application | Demonstrated scenario with explicit limits |
| `/explore/collector/` | An entity that keeps looking | Active information collection |
| `/explore/reconstruction/` | Reconstructing a server from its specification | Evidence and the engineering method |
| `/explore/research/` | Research questions | A01–A10 and future investigations |
| `/architecture/` | System architecture | ActivePEC logical model |
| `/architecture/principles/` | Principles | P01–P10 |
| `/architecture/glossary/` | Glossary | Canonical vocabulary |
| `/build/` | Build | Implementer entry and artefact index |
| `/build/morpheus/` | Morpheus | Component overview and status |
| `/build/morpheus/architecture/` | Component architecture | Existing Morpheus architecture |
| `/build/morpheus/design/` | Functional design | Existing Morpheus design |
| `/build/morpheus/spec/5/` | SPEC-5 | Historical revision, exact source preserved |
| `/build/morpheus/conformance/` | Conformance | Profile, evidence and unresolved items |
| `/participate/` | Participate | Contribution opportunities and contact routes |
| `/participate/about/` | About | Origins, scope, status and governance |

The table is a target route map, not a claim that pages exist. Only published pages appear as links; unfinished sections may be described on their parent page without dead links. Research journal entries can later live under `/explore/journal/` with date and stable slug. Additional component pages require actual documentation, not empty placeholders. Keep version identifiers in contract URLs; never silently replace a frozen revision with another.

## 5. Homepage editorial wireframe

The homepage should feel like an editorial introduction to an idea, with a precise engineering foundation beneath it. Use a restrained research-publication aesthetic rather than a dashboard or a startup conversion funnel. The site design system will specify exact typography, colour, spacing and visual assets.

```mermaid
flowchart TB
    N[Brand and global navigation] --> H[Hero: proposition and visual model]
    H --> C[Start here / Explore architecture]
    C --> M[Two ways of organizing information]
    M --> E[Three concrete examples]
    E --> V[What exists today: evidence and limitations]
    V --> D[Read the architecture / Build from specifications]
    D --> P[Invitation to participate]
    P --> F[Footer: glossary, source, status]
```

### Hero — proposed publishable copy

**ActivePEC**  
Active Persistent Entity Computing

# Computing beyond applications.

Imagine digital entities with identities of their own, information that can evolve, and behaviour that can be activated when needed. Applications and AI agents can interact with those entities without being the sole reason for their existence.

ActivePEC is an open technology initiative exploring this possibility through working software, published architectures, precise specifications and independent implementations.

Primary link: **Start here**. Secondary link: **Explore the architecture**.

Illustration: one identifiable entity at successive moments, retaining a central identity while its surrounding state and capabilities change. Avoid imagery suggesting AI consciousness, an operating system or a centralized social network. The illustration must have a meaningful text alternative.

### A different starting point

Use a two-panel illustration derived from the manifesto: separate application-owned collections versus participants interacting with a shared entity environment. Explain that the two panels are organizing models, not a categorical claim that existing applications cannot share information.

### Three ways to explore

- **A note that does not belong to a notes app.** Begin with the familiar and demonstrate persistent identity across authorized interactions.
- **An entity that keeps looking.** Introduce a collector whose behaviour can be activated periodically and whose results persist.
- **Software that can be reconstructed.** Explain how a behavioural contract can outlive a server implementation.

### Ground the ideas in evidence

A small editorial section explains that ActivePEC grew from Sodea and the Morpheus server experiments. Link to the experiment reports and component documents. State the single-server scope and outstanding execution-isolation, governance and portability questions. Do not invent benchmark numbers, adoption figures, testimonials or a release status.

### Invitation

“You do not have to write a server to contribute. Explore a use case, challenge a principle, propose an experiment, improve a specification or implement a contract independently.” Link to Participate once real contact or contribution mechanisms are established.

## 6. Start here — an editorial reading sequence

The manifesto is the anchor essay. Subsequent essays are shorter and each explores one idea through one concrete example and one explanatory device. Target roughly 500–900 words per essay as a guide, not a quota. The manifesto is intentionally longer and should remain intact. Each page ends with a natural next reading link and a deeper technical reference; no popups or mandatory signups.

| Essay | Question answered | Device | Deeper reference |
|---|---|---|---|
| Computing beyond applications | Why change the starting point? | Two organizing models | Positioning |
| Things that endure | What remains the same when information changes? | Entity timeline | P01–P03; glossary identity |
| When information can do something | How can behaviour remain associated with information? | Collector sequence | P04, P07; architecture §5–6 |
| Structure through use | Can a model grow as we understand a domain? | Before/after project example | P06; architecture §7 |
| A place for artificial intelligence | What durable environment can an AI leave behind? | Participant and entity diagram | P09; architecture §11 |

Use the entity/object distinction consistently but do not introduce implementation jargon too early. Teach a concept before assigning an acronym. Where a claim is hypothetical, use “imagine”, “could” or an explicit illustrative label; where demonstrated, link evidence.

## 7. Explore — examples and research evidence

Each example uses a compact repeatable format: question; scenario; setup; what was observed; what it means; what it does not establish; next experiment; links to principles and contracts. An illustrated scenario can be published before a reproducible experiment, provided it is labelled illustrative. Never invent execution traces.

The initial editorial priorities are the notes experiment, event/news collector and reconstruction experiment. Existing conversations report functioning clients, hooks, scheduled behaviour and independent reconstruction. Obtain sanitized artefacts and exact provenance from the project owner before presenting them as reproducible evidence. A project-management example demonstrating progressively discovered shape is a useful proposed experiment, not yet a general proof of schema emergence.

Research pages should present questions rather than a sales roadmap. Draw from architecture §14: identity scope, state consistency, execution authority, shared behaviour, shape and semantics, activation and recovery, portability, distribution/federation, AI initiative and conformance governance. Use stable IDs A01–A10. An experiment may have a negative or inconclusive result; publish it with the same care as a positive one.

Suggested status vocabulary:

| Label | Meaning |
|---|---|
| Illustrative | Constructed scenario; not observed evidence |
| Proposed | Investigation or architecture not yet realized |
| Reported | Outcome supplied by project participants, not independently reproduced for publication |
| Reproduced | Evidence and procedure available, with scope stated |

A reproduction record identifies date, implementation revision, configuration, procedure, results, limitations and relevant artefacts. Do not label a result independently reproduced simply because it was reported by another AI.

## 8. Architecture and Build — two technical reading experiences

Architecture answers why and how. Build answers exactly what a component must do and how to judge an implementation. The system architecture must be distinguished from the Morpheus component architecture. Morpheus, Fountain and Mixer retain their existing implementation names for now. Hermes is an intelligent participant, not a mandatory ActivePEC component.

For technical pages provide a clear breadcrumb, document title, revision and status, local table of contents, section anchors, source link and related-document navigation. On desktop use a section navigation column, readable content column and optional page outline. On small screens collapse navigation without hiding content or forcing horizontal page scrolling; wide tables and code may scroll locally. Diagrams require captions and textual equivalents. Exact dimensions and colours are deferred to the design system.

```mermaid
flowchart LR
    P[Principles and glossary] --> A[System architecture]
    A --> C[Component architecture]
    C --> D[Functional design]
    D --> S[Normative specification]
    S --> T[Conformance profile]
    S --> I[Independent implementation]
    I --> T
```

Each contract page must link to the raw Markdown source and, when available, the uncertainty register, exact conformance suite revision, test configuration and judgment command. An HTML rendering is never the sole technical download. The site should distinguish explanatory diagrams from normative requirements and observed exchanges. Do not turn Mermaid diagrams into contract assertions.

### Versioning and reconstruction

SPEC-5 is an existing numbered revision, not automatically a formal ActivePEC 1.0 release. Preserve it byte-for-byte as an authoritative source artefact, and render it without editorial modifications to the contract text. A separate introduction can clarify its status. The user reports a functioning independent reconstruction; exact successful suite revision and logs remain to be assembled for publication. The existing uncertainty register remains part of its context. A draft may be published with this limitation stated explicitly.

A future reconstruction bundle should contain SPEC.md, the uncertainty register, manifest, exact test configuration, suite or pinned suite reference, and reconstruction instructions. Include hashes and version identifiers. Do not offer a bundle as complete until its contents and judgment command are verified. Preserve previous published revisions and give them permanent links; a latest link may redirect to a named revision. The suite arbitrates the declared judgment profile and discrepancies must be recorded, not silently resolved.

## 9. Participation

The invitation should be broader than open-source software development. Offer specific paths: suggest a domain scenario, challenge an architectural assumption, investigate a research question, improve a glossary definition, contribute a reproducible test, or build an independent implementation. The Participate page should explain what a useful contribution looks like: clear scope, evidence where relevant, explicit assumptions and respect for privacy and execution authority.

Do not invent an organization, mailing list, forum, public issue tracker or governance board. Link only to channels the owner has established and approved. Licensing, contributor policies and moderation remain to be decided before accepting public submissions. Until then the page can state how participation is intended to work and list open questions, without implying a formal membership programme.

## 10. Publication architecture

The recommendation is a static documentation website from a dedicated Git repository, with public editorial pages and a structured technical documentation section. This brief is generator-neutral. Select a generator only after demonstrating that it supports both layouts, Markdown/Mermaid, search, stable version URLs, raw artefact downloads and accessible mobile navigation. Do not introduce a CMS or backend solely for publication. No dependency on the running Morpheus server is required.

```mermaid
flowchart LR
    E[Markdown authoring] --> G[Version-controlled source]
    G --> R[Review and validation]
    R --> B[Static build]
    B --> S[Staging preview]
    S --> A[Owner approval]
    A --> P[Public site]
    G --> Z[Versioned raw artefacts]
    Z --> P
```

A proposed source tree (actual repository name and generator remain open):

```text
activepec-publication/
  README.md
  editorial/
    POSITIONING.md
    WEBSITE-BRIEF.md
    DESIGN-SYSTEM.md
  content/
    index.md
    start/
    explore/
    architecture/
      ARCHITECTURE.md
      PRINCIPLES.md
      GLOSSARY.md
    build/
      morpheus/
        ARCHITECTURE.md
        DESIGN.md
        spec/
          5/                 # pinned source and metadata
    participate/
  assets/
    brand/
    illustrations/
    diagrams/
  release-manifests/
  tests/                     # publication checks, not component conformance
```

The actual source tree may differ with generator choice. Avoid duplicating editable copies of a specification across the website and implementation repositories. Pin releases to a source commit; render from the pinned artefact. Keep source-relative links working through explicit mapping or generated navigation. Internal editorial briefs need not be public, but should remain version controlled. No secrets, private notes, live entity data or local absolute paths should be exposed. Review source artefacts for publication suitability; if redaction is needed, obtain approval and issue a separately identified version rather than silently modifying a frozen contract.

## 11. Editorial and visual direction

Combine the intellectual restraint of a research institute with the exploratory quality of a design laboratory. Use generous space, strong hierarchy, quiet diagrams and limited accents. The homepage may use a dark introductory surface; long-form reading should prioritize legibility and user theme preference. Avoid generic AI imagery, gratuitous gradients, neon, stock photography and animated backgrounds. Use diagrams only when they convey an idea. Identity, state and relationships can form a consistent visual vocabulary across essays.

Two related templates are required: editorial (wide introductions, readable essays, illustrations and onward reading) and technical (section navigation, stable anchors, code, tables, evidence and version metadata). They share the brand, type hierarchy and accessibility rules. No meaning should depend on red/green discrimination. Motion is optional and must respect reduced-motion preferences. Design-system details are a separate deliverable, not discretionary choices for the implementer to fill in permanently.

## 12. Initial publication scope and readiness

| Asset | Readiness at brief date |
|---|---|
| Homepage | Proposed copy in this brief; needs editorial approval |
| Manifesto | Existing draft |
| Four introductory essays | Planned; need writing and review |
| Three example/experiment pages | Planned; need evidence and writing |
| Principles, glossary, system architecture | Existing drafts |
| Morpheus architecture, design, SPEC-5 | Existing engineering assets; need publication review |
| Conformance page | Needs exact test profile and evidence; can initially state limitations |
| Research questions | Existing architectural register; needs public presentation |
| Participate/About | Planned; needs actual contribution routes and policy decisions |
| Design system | Next deliverable |
| Deployment and domain | Not verified or configured by this brief |

A small coherent publication is preferable to a large navigation tree full of placeholders. Stage one can publish the homepage, manifesto, principles, glossary, architecture, approved component documents and about page. Add essays and evidence pages as reviewed. Link only to routes present in the release. Preserve the final target information architecture without pretending unfinished sections are complete.

## 13. Handover and acceptance

Hermes should implement from the approved brief, design system and content package. It may propose generator, repository and hosting options with trade-offs; it should not independently redefine ActivePEC, rewrite a normative specification or publish a site without owner approval. Establish a local/staging preview first. Record deviations and unresolved decisions. ChatGPT's role in this workflow is editorial and design development; the owner approves changes and Hermes performs technical realization in its available environment.

Acceptance criteria for the initial site:

| ID | Observable acceptance condition |
|---|---|
| W01 | Homepage communicates the entity-centric proposition, expanded name and links into editorial and technical reading. |
| W02 | Each published route is reachable through navigation or a meaningful contextual link; no broken internal links. |
| W03 | Editorial and technical layouts are recognizably related but optimized for their reading tasks. |
| W04 | Pages remain usable on narrow and wide screens, with keyboard navigation, visible focus, meaningful heading order and text alternatives. Target WCAG 2.2 AA; verify rather than claim compliance. |
| W05 | Mermaid diagrams render on staging and have captions or textual alternatives; code and tables remain readable. |
| W06 | Technical pages expose exact source, revision, status and stable anchors; raw contract bytes match the approved source. |
| W07 | Conformance claims identify their scope; absent evidence is labelled and unavailable bundle links are not advertised. |
| W08 | Search can find the expanded project name, entity, identity, persistence, behaviour, Morpheus and SPEC-5. |
| W09 | Build succeeds from a clean checkout using documented commands and pinned dependencies; no private service is required to read published pages. |
| W10 | Source and rendered output contain no unapproved secrets, private information, tracking or unpublished records. |
| W11 | Page titles, descriptions, canonical URLs and sitemap identify the correct deployed origin; staging is not indexed. |
| W12 | Owner reviews desktop and mobile staging pages and explicitly approves public deployment. |

These are proposed website acceptance criteria, not Morpheus conformance requirements. The eventual implementation specification should define concrete test commands and browser checks. Use semantic HTML, accessible controls, HTTPS and a minimal dependency footprint. Default to no analytics, accounts, cookies or external embeds requiring consent unless the owner approves a justified need. Record hosting-specific privacy implications before public launch.

## 14. Decisions still required

| Decision | Current direction |
|---|---|
| Canonical domain | activepec.org intended; verify ownership, DNS and name clearance |
| Site generator | Static, supports editorial and technical templates; choose after prototype |
| Repository and hosting | Dedicated version-controlled publication; actual organization/host pending |
| Document licences and contribution policy | Owner decision before public release |
| Initial release scope | Small coherent release; approve content inventory |
| Visual identity | Research-publication direction; next document sets detailed system |
| Evidence and downloads | Collect approved logs, exact suite and configuration; preserve uncertainty |
| Public contribution channels | Establish before advertising them |

## 15. Source basis and maintenance

This brief draws on the existing `POSITIONING.md` (especially §§8–12 and 14), `PRINCIPLES.md` (P01–P10), `GLOSSARY.md`, `MANIFESTO.md`, `ActivePEC-ARCHITECTURE.md` (§§12–15), and `Morpheus-SPEC-5.md` (§§0, 13). The route map, page sequence, editorial wireframe, release scope and acceptance criteria are proposed publication decisions. They do not modify those documents or assert additional implemented capabilities. The Mermaid diagrams are explanatory and have not been independently render-tested.

Review the brief when the audience, architectural proposition or publication evidence changes. Keep the intellectual foundation independent of the publishing technology. The next deliverable, `DESIGN-SYSTEM.md`, translates this brief into visual tokens, typography, responsive layouts, illustration conventions and component examples. The subsequent content and implementation package should be sufficient for Hermes to construct a staging website without inventing the editorial identity.
