---
title: "Principles of persistent entity computing"
description: ""
eyebrow: "Architecture / principles"
label: "Principles"
publicationStatus: "Proposed architectural principles"
revision: "Draft 0.1 · 9 December 2026"
sourceFile: "foundations/PRINCIPLES.md"
section: "Architecture"
order: 2
---
**Active Persistent Entity Computing**  
Foundational document · Draft 0.1 · 9 December 2026  
Status: proposed architectural principles; non-normative with respect to existing component specifications

> Identity persists. State evolves. Entities can act.

## 1. Purpose

We explore a computational model in which persistent digital entities are the primary organizing units of a digital environment. This document states the principles of that model, independently of any particular server, storage format, programming language, application or AI system.

[POSITIONING.md](/downloads/foundations/POSITIONING.md) explains why the initiative exists. This document explains what its architecture is intended to preserve. The component specifications establish exactly what particular implementations must do.

The principles are deliberately few. They are architectural commitments, not mathematical axioms from which every implementation detail can be deduced. Their value lies in the design decisions they help us make and the experiments they allow us to formulate.

Three kinds of proposition are distinguished:

| Kind | Purpose |
|---|---|
| Constitutive | Defines the computational model being explored |
| Architectural | Guides the realization of that model |
| Engineering | Guides the development and verification of the technology |

A principle may be adopted before all its consequences are implemented. Such adoption does not retroactively change the Morpheus reconstruction contract or establish that a prototype already satisfies the principle in full.

## 2. The conceptual model

An entity is an independently identifiable digital construct. Its technical representation is an object. The entity may represent information, a capability, a task, a definition, a physical thing or an entirely digital process. These are possible roles, not mutually exclusive classes.

```mermaid
flowchart LR
    E[Entity] --> I[Identity]
    E --> S[State]
    E --> R[Relationships]
    E --> B[Optional behaviour]
    O[Technical object representation] -. represents .-> E
    N[Entity environment] -. sustains .-> E
```

A useful abstract notation is

$$E_i(t) = (i, S_i(t), R_i(t), B_i(t))$$

where $i$ denotes identity, $S_i(t)$ state, $R_i(t)$ relationships and $B_i(t)$ optional associated behaviour at time $t$. Policy and execution context govern the operations permitted on this entity. This notation is explanatory: it does not prescribe a storage layout, a continuous-time execution model, a complete revision history or a mathematical formalism for equivalence of entities.

The essential distinction is that the identity is not defined by the current state or by the software that happens to represent it. An entity can change while remaining the same entity.

## 3. Constitutive principles

### P01 — Identity precedes representation

**An entity is distinguished by its identity, not by its current representation, attributes or the application that created it.**

**Rationale.** Two entities may contain identical information and still represent different things. Conversely, an entity may change every domain property while retaining its identity. Treating identity as independent of representation makes continuity possible across changes of interfaces, schemas and software.

**Architectural consequences.** Identity must be explicit and references must target identities within a defined scope. Human-readable names and locations may help resolve identities but should not constitute the identity model by themselves. A change of representation should not require a change of identity. The identity scope and rules for copying, deletion, recreation and migration must be defined rather than inferred from filenames or display labels.

**Limits.** Identity does not establish semantic equivalence, authenticity or ownership. Two identifiers may refer to the same real-world thing, and a single identifier is not proof of the truth of its associated state. Global uniqueness and identity federation are separate design problems.

### P02 — Existence is independent of participation

**A persistent entity can continue to exist when the application, agent or process that created it is no longer participating.**

**Rationale.** The lifetime of a useful digital construct need not coincide with the lifetime of the interaction that produced it. A research task created by an AI agent can remain available to another agent or application later. Its creator need not maintain a live execution context.

**Architectural consequences.** The environment provides explicit persistence and lifecycle services. Clients can cease participation and subsequently reconnect. Persistent state, identity and the information needed to resolve associated behaviour should be maintained outside transient client execution contexts. Retention and deletion are deliberate lifecycle operations, not automatic consequences of closing an application.

**Limits.** Persistence does not mean permanence, immortality, guaranteed availability or independence from infrastructure. Storage, recovery, retention policies and authorization remain necessary. Nor does persistence imply that all prior states are retained.

```mermaid
sequenceDiagram
    participant A as Creating application
    participant S as Entity environment
    participant B as Later participant
    A->>S: Establish entity and identity
    S-->>A: Acknowledge persistence
    Note over A,S: Creator disconnects
    Note over S: Entity remains available subject to policy
    B->>S: Resolve entity identity
    S-->>B: Current authorized representation
    B->>S: Modify or invoke permitted operation
```

### P03 — Continuity permits change

**An entity may evolve its state, relationships and associated behaviour without necessarily losing its identity.**

**Rationale.** Persistence would be of limited value if it meant that entities were frozen at creation. A task may acquire dates and dependencies; a collector may acquire new search criteria; a definition may be revised. The entity remains the point around which these changes accumulate.

**Architectural consequences.** The model distinguishes identity from mutable state, and state from its current shape. Changes are mediated by lifecycle, versioning and validation rules appropriate to the environment. Where several participants rely on an entity, incompatible changes require explicit coordination or migration. The conditions under which identity survives a transformation must be made clear.

**Limits.** Not every change should preserve identity. Splitting or merging entities, changing their meaning fundamentally, and replacing a contractual capability may require new identities. Mutability does not imply unrestricted writes, automatic history or conflict-free concurrent editing.

## 4. Architectural principles

### P04 — Behaviour may belong to the entity

**An entity may carry or reference executable behaviour that remains associated with its persistent existence.**

**Rationale.** A digital construct can be more than a record interpreted by external software. A collector can contain its criteria, accumulated information and a refresh operation; a project entity can expose an operation that calculates progress. The entity can retain a meaningful association with that capability even as clients change.

**Architectural consequences.** Behaviour can be stored, referenced, discovered and invoked according to explicit contracts. An execution environment interprets or dispatches behaviour and mediates its access to state, other entities and external services. Shared behaviour can be referenced rather than duplicated. Dependencies, activation conditions, effects and failure semantics should be explicit.

Behaviour and state are associated, not necessarily physically colocated. A language-independent architecture may realize the association through code, declarative operations, service references or other mechanisms, provided the relevant contracts are met.

**Limits.** An entity does not need behaviour to qualify as an entity. Associated behaviour need not imply a dedicated process, an AI model, a goal or unrestricted access. Code references can become unavailable or change meaning; durable association alone does not guarantee durable execution.

```mermaid
flowchart TD
    E[Persistent entity] --> S[State and relationships]
    E --> B[Associated behaviour or reference]
    T[Authorized request, event or schedule] --> X[Execution environment]
    B --> X
    X -->|Authorized read or write| S
    X -->|Permitted interaction| O[Other entities]
    X -->|Permitted service access| W[External world]
```

### P05 — Entities inhabit a common logical environment

**Entities can be addressed, related and accessed through a common logical environment by authorized participants.**

**Rationale.** Persistence and behaviour are not sufficient to establish entity-centric computing if every entity remains trapped inside a separate application. A common environment makes it possible to connect constructs created for different purposes and develop systems through their interaction.

**Architectural consequences.** Entity spaces expose consistent addressing and interaction mechanisms. Relationships can connect entities across client boundaries. Applications, agents and scripts participate through interfaces instead of requiring ownership of the underlying storage. The space mediates access according to policy.

**Limits.** Common does not mean public, globally visible, physically centralized or semantically uniform. A space can contain private entities and distinct domains of authority. Multiple spaces may exist. Federation, distributed identity resolution and cross-space consistency are open architectural questions rather than properties automatically supplied by a single-server implementation.

### P06 — Structure may emerge through use

**The complete domain model need not precede the creation of useful entities; structure may evolve through interaction, subject to explicit contracts where they are needed.**

**Rationale.** A project can begin with a handful of identifiable tasks before all possible attributes, relationships and workflows have been designed. As clients and users discover useful regularities, those regularities can become explicit models. This supports exploratory development without making provisional representations permanent by default.

**Architectural consequences.** The environment provides a common entity envelope while permitting domain-specific properties. Schema or class contracts can be introduced when shared interpretation, validation or interoperability requires them. Migrations provide a mechanism for deliberate evolution. The architecture should distinguish discovery of a recurring shape from the decision to enforce that shape.

**Limits.** A common shape is not a shared meaning. Observing that ten entities contain a field named `status` does not establish a common status vocabulary. Schema inference, automatic negotiation and safe migration are separate capabilities that require evidence. Open shapes are not an excuse to bypass contracts on which other participants rely.

```mermaid
flowchart LR
    A[Initial entities] --> B[Repeated interactions]
    B --> C[Observed regularities]
    C --> D{Shared contract needed?}
    D -->|No| B
    D -->|Yes| E[Define and review contract]
    E --> F[Validate or migrate]
    F --> B
```

This is a proposed modelling workflow, not an assertion that the current environment automatically infers and enforces schemas.

### P07 — Activation is distinct from agency

**The ability to execute, the ability to be activated without a live client and the ability to pursue goals are separate characteristics.**

**Rationale.** A note, a callable calculation, a scheduled collector and a goal-directed agent can all participate in one entity environment. Treating them all as agents would obscure the actual computational model and introduce unnecessary assumptions about intelligence or autonomy.

**Architectural consequences.** Activation mechanisms such as requests, events, schedules and work queues are distinct from the behaviour they invoke. Entities can be passive, explicitly callable or configured for automatic activation. Agent reasoning can be introduced where appropriate without becoming a prerequisite for ordinary entity operations. Automatic activation needs explicit authority, resource limits and failure handling.

**Limits.** A timer does not confer agency; an LLM call does not establish independent goals. An entity that can invoke another entity is not necessarily autonomous. Stronger claims about autonomy, planning or self-organization require specific definitions and experiments.

| Illustrative entity | Associated execution | Activation | Agency required? |
|---|---|---|---|
| Note | None | Not applicable | No |
| Calculation | Deterministic operation | Explicit request | No |
| Information collector | Search and update | Schedule or request | No |
| Event processor | Transform and publish | Matching event | No |
| Goal-directed task | Planning and tool use | Configured policy | Potentially; depends on design |

These roles are not normative entity types and may overlap within one entity.

### P08 — Participation is governed, not presumed

**Access to an entity, authority to modify it and authority to execute its behaviour must be treated as distinct questions.**

**Rationale.** Independent existence does not imply independent authority. As entities become accessible to multiple applications and agents, the consequences of a mistaken operation extend beyond an individual client. Executable behaviour can affect other entities or the external world.

**Architectural consequences.** The environment should define authenticated participants, authorization scopes, execution privileges and the handling of external credentials. Behaviour should receive only the authority needed for its intended effects. Policies must address indirect operations through hooks, event cascades and delegated work, not only direct API requests. Significant effects should be attributable and inspectable where required by the trust model.

**Limits.** This principle expresses a target trust architecture, not a security certification of Morpheus. The current reference server has known limitations involving caller-asserted identities, hook isolation and inconsistent enforcement. The required remedies must be specified and tested separately. The principle does not prescribe a particular identity provider or sandbox technology.

### P09 — Artificial intelligence is a participant, not a foundation

**AI systems may create, interpret, modify and coordinate entities, but the existence of the entity environment must not depend on a particular AI model or conversation.**

**Rationale.** AI can generate applications and behaviour, yet the artefacts produced by AI can be useful beyond its immediate context. Giving these artefacts persistent identities and interfaces creates continuity between human activity, deterministic computation and AI-assisted processes.

**Architectural consequences.** Ordinary entity operations remain available without AI. AI access and AI-generated behaviour use explicit interfaces, permissions and contracts. Information needed for future work is represented durably rather than relying solely on the originating conversation. Where behaviour depends on an external model, that dependency and its failure semantics are part of the relevant design.

**Limits.** Persistent state does not guarantee that another agent understands it, reproduces a previous model's reasoning or safely executes generated code. Model-dependent functions may be unavailable when AI services are absent. Durable artefacts require meaningful context and suitable governance to remain useful.

## 5. Engineering principle

### P10 — The contract outlives the implementation

**The identity of a specified technology is defined by its published behavioural contracts and conformance criteria, not exclusively by its reference implementation.**

**Rationale.** If the architecture can be expressed precisely enough that a fresh implementer can reconstruct a compatible server, the technology can survive changes of language, framework and codebase. This mirrors at the engineering level the continuity sought for entities at the computational level.

**Architectural consequences.** Maintain human-readable architecture and functional design separately from normative component contracts. Specify observable effects, refusals, wire forms, persistence formats and execution interfaces. Pair contracts with versioned executable conformance suites. Record uncertainties and deviations rather than silently filling gaps. Independent reconstruction provides a practical way to challenge the sufficiency of a specification.

For an identified conformance profile, the suite is the operational arbiter of the reconstruction experiment. A discrepancy between suite and prose must be recorded and resolved through specification governance; a passing test does not silently amend the published normative contract.

**Limits.** A passing finite suite establishes evidence only within its tested scope. It does not prove equivalence in every possible state, security, performance or operational reliability. Implementation independence does not by itself guarantee portability of stored entities or executable behaviour between implementations.

```mermaid
flowchart TD
    A[Architecture: intention] --> D[Functional design: understanding]
    D --> S[Specification: observable contract]
    S --> T[Versioned conformance suite]
    S --> I[Independent implementation]
    I --> V[Execute conformance]
    T --> V
    V --> F{Discrepancy?}
    F -->|Yes| R[Classify and record]
    R -->|Specification or suite issue| S
    R -->|Implementation issue| I
    F -->|No| E[Evidence for tested profile]
```

## 6. How the principles fit together

The principles form a hierarchy of concerns, not a strict logical proof. Identity, persistence and change define the persistent entity. Behaviour and common environment enable entity-centric computation. Modelling, activation and governance shape how that computation operates. AI participation and implementation independence extend the model into contemporary engineering practice.

```mermaid
flowchart TD
    subgraph C[Constitutive foundation]
        P1[Identity] --> P2[Persistence]
        P1 --> P3[Continuity through change]
    end
    C --> P4[Associated behaviour]
    C --> P5[Common environment]
    P4 --> P7[Activation distinct from agency]
    P5 --> P6[Evolving structure]
    P4 --> P8[Governed participation]
    P5 --> P8
    P7 --> P9[AI as participant]
    P8 --> P9
    P10[Implementation-independent contracts] -. governs realization .-> C
    P10 -. governs realization .-> P5
```

The arrows show conceptual dependencies or guidance, not mandatory software interfaces. For example, identity is necessary to describe continuity, but the diagram does not claim that assigning an identifier automatically establishes persistence.

### A concrete illustration: the research collector

Consider a collector created to discover new publications about a particular subject. A human or an AI agent establishes its identity and initial search criteria. It may be configured with a refresh operation and a schedule. Results accumulate in its state or in linked entities. An independent application presents those results, and another participant may refine the criteria.

| Stage | Principle illustrated |
|---|---|
| Create collector with its own identifier | P01 |
| Original creator disconnects | P02 |
| Criteria and results evolve | P03 |
| Refresh capability remains associated | P04 |
| A second application reads the collector | P05 |
| New metadata is introduced as needs emerge | P06 |
| A schedule invokes a deterministic refresh | P07 |
| Only authorized participants can invoke or modify it | P08 |
| An AI may refine the criteria but is not needed for retrieval | P09 |
| A compatible server can be evaluated against the same interface contracts | P10 |

The example is illustrative, not a recorded execution trace. It demonstrates the intended interaction among principles without requiring every entity to exhibit all capabilities.

## 7. Relationship to the existing engineering baseline

The original Sodea experiments and Morpheus server provide an initial realization of several principles. They also reveal where further design is required.

| Principle | Existing baseline or evidence | Remaining question |
|---|---|---|
| P01 Identity | SPEC-5 §2, §4: explicit identifiers and address resolution | Identity across servers, deletion and reuse |
| P02 Persistence | SPEC-5 §2, §11: storage and object backup | Complete operational recovery, portability of dependencies |
| P03 Change | SPEC-5 §4, §8: updates and migrations | Concurrency, semantic evolution and history policies |
| P04 Behaviour | SPEC-5 §6: hooks and shared references | Versioned behaviour contracts and execution isolation |
| P05 Common environment | SPEC-5 §4 and reported independent clients | Federated addressing and cross-space interaction |
| P06 Evolving structure | SPEC-5 §2, §8: open shapes, validation and migrations | Contract discovery and governance; validation across write paths |
| P07 Activation | SPEC-5 §6–7: hooks, events, schedules and work | Durable coordination and explicit autonomy models |
| P08 Governance | SPEC-5 §3, §6, §0: ACLs and documented exclusions | Authenticated identities, consistent authority and resource limits |
| P09 AI participation | SPEC-5 §6 and reported Hermes experiments | Safe delegation and durable interpretation of AI-created artefacts |
| P10 Replaceable implementation | Reported independent reconstruction from SPEC-5 | Reproducible public test profile, broader compatibility and evidence |

This table is a mapping, not a conformance claim. In particular, SPEC-5 permits raw hook saves that bypass ordinary HTTP write validation and version increments; the current model does not provide universal schema invariants. Its access controls and execution model should not be mistaken for a complete security architecture.

## 8. Architectural consequences to investigate

The principles are useful when they force specific design questions rather than simply describe desirable qualities.

| Design tension | Question to resolve |
|---|---|
| Identity versus change | When does a change constitute a new entity rather than a new state? |
| Persistence versus deletion | How do retention, erasure, references and recovery interact? |
| Openness versus contracts | When is an evolving shape promoted to a binding interface? |
| Behaviour versus authority | Whose permissions govern an automatically activated entity? |
| Shared behaviour versus stability | How can a reference evolve without breaking dependent entities? |
| Common space versus distribution | What continuity can be promised when storage and execution move between servers? |
| AI initiative versus oversight | What actions may an agent initiate without human review? |
| Compatibility versus improvement | How are existing contracts evolved without preserving defects indefinitely? |

These are open questions, not decisions already settled by the principles. Their answers belong in architectural decision records, future component specifications and experiments.

### Evaluating a proposed feature

A proposal should explain which principle it advances, which assumptions it introduces, what observable outcome would indicate success, and what trade-offs or restrictions it creates. If a proposal contradicts a principle, the contradiction should be recorded and either the design or the principle deliberately revised.

For instance, an automatic schema inference feature should not be justified merely by P06. It should define what is inferred, how uncertainty is represented, who authorizes enforcement, how existing entities are handled and how the outcome is tested.

## 9. Boundaries of the model

The model does not require all entities to execute, all applications to abandon their local state, all data to reside in one physical store, all relationships to have formal ontological semantics, or all participants to use AI. It does not require entities to retain every historical state or to be globally accessible.

The model also does not establish that entity-centric computation is universally superior to application-centric approaches. The choice should be justified by the problem: continuity across clients, reuse of persistent artefacts, evolving information models or associated execution may be valuable in some domains and unnecessary in others.

The principles intentionally do not choose a database engine, object serialization, programming language, event delivery guarantee, distributed consistency model or licensing regime. Those decisions need their own requirements and evidence.

## 10. Summary and status

| ID | Principle | Kind |
|---|---|---|
| P01 | Identity precedes representation | Constitutive |
| P02 | Existence is independent of participation | Constitutive |
| P03 | Continuity permits change | Constitutive |
| P04 | Behaviour may belong to the entity | Architectural |
| P05 | Entities inhabit a common logical environment | Architectural |
| P06 | Structure may emerge through use | Architectural |
| P07 | Activation is distinct from agency | Architectural |
| P08 | Participation is governed, not presumed | Architectural |
| P09 | Artificial intelligence is a participant, not a foundation | Architectural |
| P10 | The contract outlives the implementation | Engineering |

The identifiers are proposed stable references for future architectural documents and decision records. They are not executable conformance requirement identifiers. Changes to their meaning should be reviewed and versioned.

These principles are a proposed synthesis of Zeptosphere's positioning and the Sodea/Morpheus experiments. The division into ten principles, the abstract notation, the target governance commitments and the conceptual diagrams are editorial and architectural proposals, not previously approved formal definitions. The existing specifications remain unchanged. No new runtime tests or historical novelty research were conducted for this document.

**Next companion:** `GLOSSARY.md`, which should make the terminology of identity, entity, object, state, behaviour, activation, agency and space precise enough to support the subsequent manifesto and system architecture.

### Source basis

- [POSITIONING.md](/downloads/foundations/POSITIONING.md), draft 0.1, 9 December 2026.
- [Morpheus architecture](/architecture/), 8 December 2026.
- [Morpheus SPEC-5](/build/morpheus/spec/5/), server-only reconstruction contract, especially §§0, 2–8, 11 and 13.
- Project discussions concerning entity versus object terminology, application independence and the reported independent reconstruction experiments.

The Mermaid diagrams are explanatory source definitions and have not been independently render-tested.
