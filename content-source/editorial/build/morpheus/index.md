# Morpheus — an experimental entity server

Morpheus originated in Sodea, the experimental project from which ActivePEC emerged. It provides a persistent space of independently identifiable objects, with optional executable behaviour and interfaces for applications and agents. In ActivePEC terminology, those objects are technical representations of entities.

Morpheus is a concrete implementation, not a mandatory component of every future ActivePEC environment. Its existing names and wire contracts are retained in the technical documentation.

## Responsibilities

The existing server baseline defines object storage and validation, identity and slug resolution, HTTP interaction, rendering, Python and JavaScript hook execution, event processing, scheduled activation, background work, bulk migrations, media, instrument history and backup portability. Optional directory mounting and metrics are also described. Configuration determines which facilities are available. These are source-derived responsibilities; their listing is not a claim that every scenario has passed independent tests.

Fountain is a human-facing object editor; Mixer performs scripted construction and maintenance; Hermes is an intelligent participant. Notes, event-search and news applications interact with the space. The server-only reconstruction contract excludes the bundled application-specific hosting routes and static clients.

## Read the documents in order

| Document | Function | Authority |
|---|---|---|
| [Morpheus architecture](/build/morpheus/architecture/) | Why the component exists and how it relates to its environment | Explanatory |
| [Functional design](/build/morpheus/design/) | Logical responsibilities and operation sequences | Explanatory |
| [SPEC-5](/build/morpheus/spec/5/) | Observable server-only reconstruction contract | Candidate normative contract within its declared scope |
| [Conformance](/build/morpheus/conformance/) | How compatibility is judged and what evidence is missing | Profile-dependent |

## Current boundaries

The supplied specification identifies the baseline as Morpheus `1.0.0-consolidated`, from the archive supplied on 8 December 2026. SPEC-5 is a reconstruction-informed candidate, not an independently verified release of ActivePEC. It excludes historical security defects from required compatibility and identifies outstanding evidence. It does not define federation or distributed execution. The class facility does not imply a separate class-specific runtime beyond type-schema validation.

A functioning independent reconstruction has been reported, but the exact candidate revision, suite and execution profile need to be established before stronger public claims are made. The broader architecture describes research directions which should not be read as existing Morpheus guarantees.

[Read the component architecture](/build/morpheus/architecture/) · [Read the reconstruction case study](/explore/reconstruction/)
