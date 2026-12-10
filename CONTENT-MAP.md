# Where the words live

One file per page. Everything under `content-source/` is Markdown with YAML frontmatter;
the pages under `src/pages/` and `src/content/documents/` are generated from it on every build
and are overwritten — editing them changes nothing.

| Route | Source file | Words |
|---|---|---|
| `/architecture/` | `content-source/foundations/ActivePEC-ARCHITECTURE.md` | 4,435 |
| `/architecture/glossary/` | `content-source/foundations/GLOSSARY.md` | 4,107 |
| `/architecture/principles/` | `content-source/foundations/PRINCIPLES.md` | 3,814 |
| `/build/` | `content-source/editorial/build/index.md` | 486 |
| `/build/morpheus/` | `content-source/editorial/build/morpheus/index.md` | 374 |
| `/build/morpheus/architecture/` | `content-source/technical/morpheus/ARCHITECTURE.md` | 3,566 |
| `/build/morpheus/conformance/` | `content-source/editorial/build/morpheus/conformance.md` | 589 |
| `/build/morpheus/design/` | `content-source/technical/morpheus/DESIGN.md` | 5,899 |
| `/build/morpheus/spec/5/` | `content-source/technical/morpheus/Morpheus-SPEC-5.md` | 8,620 |
| `/explore/` | `content-source/editorial/explore/index.md` | 130 |
| `/explore/collector/` | `content-source/editorial/explore/collector.md` | 733 |
| `/explore/notes/` | `content-source/editorial/explore/notes.md` | 730 |
| `/explore/reconstruction/` | `content-source/editorial/explore/reconstruction.md` | 904 |
| `/explore/research/` | `content-source/editorial/explore/research.md` | 369 |
| `/participate/` | `content-source/editorial/participate/index.md` | 340 |
| `/participate/about/` | `content-source/editorial/participate/about.md` | 401 |
| `/start/` | `content-source/editorial/start/index.md` | 140 |
| `/start/ai/` | `content-source/editorial/start/ai.md` | 704 |
| `/start/behaviour/` | `content-source/editorial/start/behaviour.md` | 654 |
| `/start/entities/` | `content-source/editorial/start/entities.md` | 660 |
| `/start/manifesto/` | `content-source/editorial/start/manifesto.md` | 1,783 |
| `/start/positioning/` | `content-source/foundations/POSITIONING.md` | 2,773 |
| `/start/structure/` | `content-source/editorial/start/structure.md` | 680 |

**23 pages, 42,891 words.**

## Editing

The package is hash-sealed: `content-source/SHA256SUMS` records every file, and the build
refuses to run if a file no longer matches. After an edit:

```
npm run reseal     # renew the manifest
npm run build      # regenerate the pages
```

The seal records integrity, not authorship: git records who changed what.

## What drives the layout

Each file begins with frontmatter. In the generated page it becomes the opening of the
page: `title` is the h1, `description` the meta description, and the eyebrow and hero note
are set in `scripts/prepare.mjs` per route. Changing a title changes the page heading;
changing prose changes nothing else.
