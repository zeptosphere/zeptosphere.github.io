# ActivePEC website — acceptance checklist
Draft 0.1 | 9 December 2026

Report each ID as PASS / FAIL / NOT TESTED / NOT APPLICABLE with command, evidence path, version/commit and notes. Not tested is not passed. Any publication-blocking failure prevents release. Local preview can be reviewed with disclosed unresolved items. Cross-reference WEBSITE-BRIEF W01–W12 and DESIGN-SYSTEM §11, which remain applicable.

| ID | Observable requirement | Verification |
|---|---|---|
| AC01 | All 23 intended routes render in local preview; no route collision or duplicate H1 | Crawl route manifest; compare response and heading counts |
| AC02 | Homepage uses approved proposition, expanded name, two pathways, examples and evidence limits | Visual and copy review |
| AC03 | Editorial and technical layouts share navigation, tokens and theme but differ in reading structure | Screenshots and owner review |
| AC04 | All internal links, anchors, assets and downloads resolve, including base-prefixed project deployment | Automated crawl root and subpath builds; anchor check |
| AC05 | No page-wide overflow at 320, 375, 768, 1024, 1440 CSS px; code/table overflow local | Browser tests plus screenshots at representative widths |
| AC06 | Keyboard menu/search/theme, skip link, focus return, logical heading order, visible focus | Manual keyboard test; automated accessibility scan both themes |
| AC07 | WCAG 2.2 AA target, contrast and non-colour cues; reduced motion and zoom/reflow | Contrast audit, 200% zoom, 320 CSS px, forced colours; record limits |
| AC08 | All SVGs and Mermaid diagrams render with meaningful text alternatives; labels legible | Enumerate figures, inspect both themes and narrow view; diagram build logs |
| AC09 | Technical code, JSON, math and headers faithful; normative source and uncertainty JSON exact bytes | Hash comparison against SHA256SUMS and representative rendered comparisons |
| AC10 | Stable anchors and revision/status on technical pages; no invented conformance claims | Check P01–P10, A01–A10, SPEC-5 candidate label and evidence wording |
| AC11 | Global search finds ActivePEC, expanded name, entity, identity, persistence, behaviour, Morpheus and SPEC-5 in approved pages | Query tests; keyboard result navigation; no draft results in release |
| AC12 | Clean install/build/check/test from checkout with pinned dependencies | Record Node/npm versions, commands, exit codes and artifact hash |
| AC13 | Reading/navigation works without JS; theme and search degrade clearly | Disable JS, verify content and links |
| AC14 | No unapproved sources, credentials, internal evidence, private paths or telemetry in release artifacts or public Git history | Explicit allowlist diff; secret scan and manual review; no public push before approval |
| AC15 | Local preview isolated; release requires explicit approved commit/manifest | Inspect workflows, permissions and negative test of unapproved build/deploy |
| AC16 | Metadata, canonical URLs, sitemap and robots match release host; no draft paths | Inspect generated output; run root/subpath URL checks |
| AC17 | Fonts and assets have confirmed redistribution terms; no external font or analytics requests | License register and browser network inspection |
| AC18 | Visual review completed; owner signs off on logo, typography and all publishable pages | Record approval and screenshot set |
| AC19 | GitHub owner/repo, visibility, hosting plan, domain ownership and DNS authorized | Explicit owner confirmation; record before changes |
| AC20 | Approved deployment HTTPS works and rollback documented | After approval only: check live URLs, workflow logs, commit and rollback instructions |

## Release gate
Owner approves exact commit, route/asset allowlist, licensing, brand clearance, evidence wording, technical sources, contact channels (or absence), repository visibility and domain plan. No public deployment until applicable pre-release checks pass or owner explicitly accepts a documented noncritical deviation. Privacy, credentials, source integrity and unauthorized deployment failures are non-waivable by Hermes. AC20 is post-release verification. A reported historical server test is not a website acceptance test.
