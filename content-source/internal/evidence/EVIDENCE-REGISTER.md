# Explore editorial evidence register (internal)

Draft 0.1 — 9 December 2026. This is an incremental editorial package, not a public release or a reproducibility bundle.

| Claim | Source inspected or reported | Gate before stronger claim |
|---|---|---|
| Notes client uses server Note records | app.zip: app/static/notes/app.js, lines 1–5, 166–186, 361–380 | Capture sanitized cross-client sequence and configuration |
| Event/news applications work | Project owner's report; ActivePEC-ARCHITECTURE §§11–12 records scenarios as illustrative | Obtain actual sanitized collector definition and run trace |
| Scheduler invokes onTick | app.zip: app/events/scheduler.py; SPEC-5 §7 | Controlled activation, restart and failure tests |
| Search and LLM hook helpers | SPEC-5 §§5–6 | Fixture-provider traces, permissions and budget tests |
| Earlier specification corrections | REVIEW-reconstruction-spec-2026-12-08.md; SPEC-4 engineering review | Publish review with privacy clearance |
| Fourth build 57/58 | SPEC-5 §13.3 (reported) | Exact suite, revision, config, candidate commit, complete logs |
| SPEC-5 verification status | SPEC-5 header and §13.2 | Reconcile later owner reports with pinned evidence; do not mark tested until verified |
| Ten research topics | ActivePEC-ARCHITECTURE §14 | No experiment claimed complete |

No server or client code executed in preparing this package. No source archives, live object data, credentials or private paths included. Mermaid blocks are illustrative and not render-tested. Review the internal source register before publishing links to source artefacts.
