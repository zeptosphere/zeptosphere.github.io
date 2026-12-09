# ActivePEC — Content inventory

Draft 0.3 · 9 December 2026. Target routes from WEBSITE-BRIEF §4. Draft means written, not approved for deployment. Original foundational and technical assets remain outside this incremental package, except the unchanged manifesto copy for editorial staging.

| Route | Source | Status / gate |
|---|---|---|
| `/` | WEBSITE-BRIEF §5 | Copy proposed; compose homepage |
| `/start/` | start/index.md | Draft supplied |
| `/start/manifesto/` | start/manifesto.md | Existing source copied unchanged; map source links |
| `/start/entities/` | start/entities.md | New draft; SVG supplied in asset package; integration pending |
| `/start/behaviour/` | start/behaviour.md | New draft; SVG supplied in asset package; integration pending |
| `/start/structure/` | start/structure.md | New draft; SVG supplied in asset package; integration pending |
| `/start/ai/` | start/ai.md | New draft; SVG supplied in asset package; integration pending |
| `/explore/` | explore/index.md | Draft supplied |
| `/explore/notes/` | explore/notes.md | Draft supplied; cross-client test pending |
| `/explore/collector/` | explore/collector.md | Draft supplied; sanitized trace pending |
| `/explore/reconstruction/` | explore/reconstruction.md | Draft supplied; exact judgment profile and logs outstanding |
| `/explore/research/` | explore/research.md | Draft supplied; proposals only |
| `/architecture/` | ActivePEC-ARCHITECTURE.md | Existing draft; approval |
| `/architecture/principles/` | PRINCIPLES.md | Existing draft; approval |
| `/architecture/glossary/` | GLOSSARY.md | Existing draft; approval |
| `/build/` | build/index.md | Draft supplied |
| `/build/morpheus/` | build/morpheus/index.md | Draft supplied |
| `/build/morpheus/architecture/` | ARCHITECTURE.md (Morpheus) | Existing; publication review |
| `/build/morpheus/design/` | DESIGN.md | Existing; publication review |
| `/build/morpheus/spec/5/` | Morpheus-SPEC-5.md | Preserve exact bytes; review for publication |
| `/build/morpheus/conformance/` | build/morpheus/conformance.md | Draft supplied; exact profile and evidence outstanding |
| `/participate/` | participate/index.md | Draft supplied; actual channels and licensing outstanding |
| `/participate/about/` | participate/about.md | Draft supplied; owner approval |

## Assembly rules

- Map source-relative links in the unchanged manifesto to canonical routes, without editing the authoritative source. New editorial navigation uses proposed root-relative routes. Suppress links to unpublished pages in release builds.
- Keep internal briefs out of the public site unless approved. Keep versioned normative artefacts intact. Do not claim a formal standard or mature production infrastructure.
- Review all content for private information, licensing and evidence. Resolve domain, repository and governance decisions before public deployment.
- Source basis for new essays: POSITIONING §§1–5, PRINCIPLES P01–P09, GLOSSARY, MANIFESTO, ActivePEC-ARCHITECTURE §§3–9 and 11–12, WEBSITE-BRIEF §6, DESIGN-SYSTEM §7. Examples are illustrative expansions; no new tests or results are claimed.
- Next increment: framework selection, implementation specification, acceptance tests and Hermes handover. Explore sources and status are documented in EVIDENCE-REGISTER.md. Start Here files remain in Editorial-01.

## Consolidated package paths
Editorial sources are under `editorial/`; foundational sources under `foundations/`; Morpheus originals under `technical/morpheus/`; homepage source is `design/WEBSITE-BRIEF.md` §5. Earlier references to incremental packages describe provenance, not missing dependencies. See `ROUTES.json` for exact mappings.
