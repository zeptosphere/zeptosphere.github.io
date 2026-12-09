---
title: "Glossary of persistent entity computing"
description: ""
eyebrow: "Architecture / glossary"
label: "Glossary"
publicationStatus: "Proposed canonical vocabulary"
revision: "Draft 0.1 · 9 December 2026"
sourceFile: "foundations/GLOSSARY.md"
section: "Architecture"
order: 3
---
**Active Persistent Entity Computing**  
Foundational document · Draft 0.1 · 9 December 2026  
Status: proposed canonical vocabulary; explanatory, not a component conformance specification

> Identity persists. State evolves. Entities can act.

## 1. Purpose and conventions

This glossary establishes the vocabulary of persistent entity computing. It complements [POSITIONING.md](/downloads/foundations/POSITIONING.md) and [PRINCIPLES.md](/architecture/principles/), and provides a linguistic foundation for the manifesto, architecture and public website.

Its purpose is not to redefine established computer science terminology universally. It specifies how terms are used within this initiative. Where an existing implementation uses a term differently, its versioned specification remains authoritative for its interfaces. In particular, changing the conceptual vocabulary from object to entity does not rename existing HTTP routes, JSON fields, identifiers or stored references.

The definitions below distinguish three kinds of terminology: **conceptual** terms describe the model; **architectural** terms describe its realization; **engineering** terms describe its specification and verification. Definitions are proposed for adoption and may be refined as the research progresses.

## 2. The vocabulary at a glance

| Term | Short definition |
|---|---|
| Entity | An independently identifiable digital construct. |
| Object | A technical representation of an entity. |
| Identity | The distinction that allows an entity to be recognized across changes. |
| State | Information associated with an entity at a given time. |
| Persistence | Continuity beyond the lifetime of a particular participating application or execution. |
| Relationship | An association between identifiable entities. |
| Behaviour | An optional computational capability associated with an entity. |
| Activation | The initiation of execution of an associated behaviour. |
| Agency | The capacity to pursue goals through decisions and actions. |
| Entity space | A common logical environment in which entities exist and can be accessed and related. |
| Participant | A person or computational system interacting with the entity environment. |
| Governance | The policies and authority governing participation and operations. |

```mermaid
flowchart TD
    E[Entity] --> I[Identity]
    E --> S[State]
    E --> R[Relationships]
    E --> B[Optional behaviour]
    O[Object representation] -. represents .-> E
    N[Entity space] -. sustains .-> E
    P[Participant] --> N
    G[Governance] -. constrains interaction .-> N
    A[Activation] --> B
```

The diagram expresses conceptual associations, not a prescribed JSON structure or software class hierarchy.

## 3. Initiative and computational model

### Zeptosphere

The research publication exploring **persistent entity computing and active entity spaces** through principles, architectures, specifications, experiments and implementations. Zeptosphere is the publication identity, not the name of a computational model, mandatory server or corporate entity. Its openness is an intended direction; specific licensing and governance arrangements require separate decisions.

### Persistent Entity Computing (PEC)

A computational approach in which persistent digital entities are primary organizing units of information and computation, rather than being defined exclusively by the applications manipulating them.

PEC does not require the removal of applications, a particular database or artificial intelligence. It is a proposed organizing model, not an assertion that the underlying ideas are unprecedented. See P01–P05 and P09.

### Entity-centric computing

A broader descriptive expression for computing organized around entities. PEC is the particular approach explored by Zeptosphere, emphasizing persistence and independent identity. Use the broader term when discussing related approaches without claiming that they conform to the published specifications.

### Persistent Entity Space (PES)

An entity space providing persistence, identity resolution and access to entities. A PES may provide additional services. The term alone does not establish support for executable behaviour or a particular consistency model.

### Persistent Active Entity Space (PAES)

A PES that also supports the activation and execution of behaviour associated with entities. Individual entities need not exercise that capability. PAES describes the capabilities of the environment, not a requirement that every inhabitant be continuously executing or autonomous.

```mermaid
flowchart TD
    PEC[PEC: computational approach] --> PES[PES: supporting environment]
    PES --> PAES[PAES: environment supporting associated execution]
    PAES --> ES[Entity server realization]
    AP[research initiative] -. explores and specifies .-> PEC
    AP -. develops and tests .-> PAES
```

This is the provisional taxonomy established in POSITIONING §6. The arrows express realization and specialization, not a formal inheritance relation. PES and PAES are proposed terms, not yet separately specified conformance profiles.

## 4. Entity, identity and representation

### Entity

An independently identifiable digital construct. An entity may represent information, a physical thing, a task, a computational capability, a definition, a collection or an AI-assisted process. Its identity is not reducible to the current values of its properties.

An entity need not possess behaviour, correspond to a real-world object, or instantiate a declared class. Its existence as a digital construct should not be confused with the existence or authenticity of whatever it represents.

### Entity object (object)

A technical representation of an entity through which an implementation stores, accesses or manipulates it. Morpheus currently uses JSON documents with an identity envelope and domain properties, optionally including execution configuration.

In conceptual writing, prefer *entity* when discussing what persists and *object* when discussing the representation. In documentation of the existing Morpheus API, retain *object* where it names the actual interface. See P01.

### Identity and identifier

**Identity** is the distinction by which an entity remains recognizable as the same entity across permitted changes. An **identifier** is a value used to refer to that identity within a defined scope. Identity is a conceptual property; an identifier is its operational expression.

Identical state does not establish identical identity. An identifier is not proof of authenticity, ownership, global uniqueness or semantic equivalence with a real-world referent. Rules for identity scope, copying, merging and reuse remain architectural questions.

### Address, name and alias

An **address** is a reference through which an entity can be located or accessed in an environment. A **name** is a designation useful to participants, often human-readable. An **alias** is an additional designation that may resolve to the same entity. These may coincide with identifiers but are not conceptually interchangeable.

Morpheus uses `@id`, slug paths and explicitly supplied aliases. Its existing resolution rules belong in SPEC-5; the conceptual model does not promise that renaming automatically preserves every former address.

### Representation and referent

A **representation** is an encoding or view of an entity. A **referent** is the thing, idea or process that the entity represents, if any. For example, an entity representing a temperature sensor is neither the physical sensor nor necessarily identical to any single JSON representation of it.

```mermaid
flowchart LR
    A[Physical sensor] <-->|represented by| E[Sensor entity]
    E --> I[Stable identity]
    J[JSON object] -. encodes .-> E
    V[Application view] -. presents .-> E
```

### Entity equivalence

A question of whether entities are considered the same under a specified criterion. Identity equality, equal state and reference to the same external thing are distinct criteria. The architecture does not yet define a general equivalence relation across entity spaces.

## 5. Time, state and continuity

### State

Information associated with an entity at a given time. State may include domain properties, accumulated observations and operational status. In the abstract model of PRINCIPLES §2, relationships and behaviour are shown separately to make their roles visible; an implementation may encode them together with state.

### Persistence

The capability of an entity to continue to exist beyond the lifetime of a particular creating or participating application, agent or process. Persistence depends on supporting infrastructure and lifecycle policy. It is not immortality, permanent availability, continuous execution or a promise to retain every historical state. See P02.

### Continuity

The preservation of an entity's identity across permitted changes of state, relationships, behaviour or representation. Continuity and mutability are compatible; not every transformation must preserve identity. See P03.

### Evolution

Change in an entity or its associated properties, relationships, structure or behaviour over time. Evolution may result from deliberate editing, external observations, execution or migration. The word does not imply autonomous adaptation, biological evolution or automatic learning.

### Lifecycle

The sequence of existence and operational conditions of an entity, including creation, modification and possible deletion. Execution may have a separate lifecycle from the entity itself. Exact lifecycle states, transitions and retention rules belong to a component contract.

### Version and history

A **version** is a marker distinguishing revisions according to a defined contract. **History** is retained information about past states, events or observations. A version marker does not imply that earlier states are retrievable. In Morpheus, ordinary HTTP writes increment the version while raw hook saves need not; its `/history` interface concerns instrument price history rather than a universal object revision log (SPEC-5 §§2, 4, 6, 10).

### Retention and deletion

**Retention** concerns how long information or entities are kept. **Deletion** ends or removes an entity's availability according to a lifecycle contract. Persistence does not prohibit deletion. Rules for residual references, identifier reuse, backups and erasure remain separate decisions.

```mermaid
flowchart LR
    C[Create identity i] --> S1[State at t1]
    S1 --> S2[State at t2]
    S2 --> S3[State at t3]
    S3 --> D[Deletion or continued existence]
```

The diagram describes continuity, not a guarantee of recorded snapshots.

## 6. Relationships, shape and meaning

### Relationship and reference

A **relationship** is an association between identifiable entities. A **reference** is the representational mechanism used to designate a target. A reference can encode a relationship without establishing its meaning or guaranteeing that the target is accessible or still exists.

### Collection

An entity or representation grouping other entities or references for a purpose. A collection can itself be identifiable. The model does not require that membership be implemented as containment, ownership or a database join.

### Shape

The structural arrangement of an entity's representation, including properties and their forms. A shape may be observed, inferred or explicitly constrained. Shape is not the same as identity or meaning.

### Schema

An explicit description of permitted or expected representation structures. A schema may be used for validation, interoperability or documentation, depending on the applicable contract. A schema does not by itself establish the meaning or truth of data.

### Class and class entity

A **class** is a definition grouping entities or specifying a shared shape or other agreed properties. A **class entity** is an identifiable representation of such a definition within the entity environment. Treating a class as an entity makes its definition accessible and potentially evolvable within the same conceptual model.

A class entity is not automatically an enforced schema. In the current Morpheus baseline, schema validation is a specified operation, and raw hook writes can bypass ordinary validation. A universal invariant tying all entities to class contracts is not established.

### Emergent structure

The development of regularities and useful information models through creation and interaction before a complete domain schema is imposed. Emergence may be recognized by humans or computational participants; automatic inference or enforcement is not implied. See P06.

### Shape contract

An agreed structural constraint applied at specified interaction boundaries. Its scope and enforcement must be stated. A shape contract may support interoperability without requiring that all internal states satisfy the same constraint.

### Ontology and semantics

An **ontology** is an explicit account or model of concepts and their relationships within a domain. **Semantics** concerns the meaning of entities, properties and relationships. The model's ontological emphasis on identity and existence does not make it an ontology reasoner, nor does the use of identifiable entities or JSON-LD-style fields automatically establish shared semantic interpretation.

### Validation and migration

**Validation** checks a representation against stated requirements. **Migration** is a deliberate transformation of existing representations, state or structure, typically to accommodate a change of contract or model. Validation and migration are separate operations; passing validation is not proof of semantic correctness. See P06 and SPEC-5 §§2, 8.

## 7. Behaviour and execution

### Behaviour

A computational capability associated with an entity. Behaviour may be deterministic, AI-assisted or mediated by an external service. It can be stored with the entity or referenced separately. Association does not imply continuous execution or unrestricted authority. See P04.

### Method and hook

A **method** is a callable operation associated with an entity. A **hook** is the mechanism used by the current reference implementation to associate executable code or a code reference with an object. Hooks can be invoked explicitly or by defined server mechanisms. The terms should not be treated as requiring an identical calling convention in all future implementations.

### Shared behaviour

Behaviour that multiple entities can reference instead of maintaining separate copies. Changes to the shared definition may affect dependent entities. Versioning, dependency resolution and compatibility of shared behaviour need explicit contracts. Morpheus currently supports one-hop hook references resolved at invocation time (SPEC-5 §6).

### Activation, execution and invocation

**Activation** initiates an associated behaviour. **Invocation** is a particular request or mechanism for initiating it. **Execution** is the computational performance of the behaviour. Activation may be requested by a participant or triggered automatically; execution can fail, return a result or cause permitted effects.

### Event and subscription

An **event** is a notification of an occurrence or change offered to an event mechanism. A **subscription** describes interest in events satisfying specified conditions. An event does not imply guaranteed delivery, durable history or an exactly-once execution policy. The reference server's matching and cascade behaviour is defined in SPEC-5 §7.

### Schedule and work

A **schedule** defines time-related conditions for activation. **Work** is a task or operation to be processed, potentially represented as persistent state. Neither term implies a particular scheduler, queue, retry policy or successful completion guarantee.

### Active entity

An entity possessing or referencing executable behaviour that can be activated. It may be inactive at a given time. The term describes capability rather than a permanent runtime process.

### Passive entity

An entity without associated executable behaviour in its current configuration. It may be created, updated, related and interpreted by participants or other entities. Passive entities are first-class inhabitants of a PAES.

### Automatically activated entity

An active entity configured for activation by a schedule, event or other defined trigger without requiring an explicit request for every execution. Automatic activation is not sufficient evidence of agency.

### Agency, autonomy and agent

**Agency** is the capacity to pursue goals through decisions and actions. **Autonomy** describes the degree to which such decisions and actions can occur without ongoing external direction, within defined authority and constraints. An **agent** is a computational participant exercising agency; it may itself be represented by persistent entities, but the terms entity and agent are not synonyms.

These are working distinctions rather than a formal theory of agency. The project has not established a universal agent model or a scale of autonomy. See P07–P09.

```mermaid
flowchart TD
    E[Entity] --> Q{Associated executable behaviour?}
    Q -->|No| P[Passive entity]
    Q -->|Yes| A[Active entity]
    A --> I[Explicit invocation]
    A --> T[Configured automatic activation]
    A --> G[Possible goal-directed behaviour]
```

The three branches beneath active entity are capabilities that may coexist, not mandatory stages of maturity.

## 8. Environment and participation

### Entity space

A common logical environment in which entities can exist, be addressed, related and accessed by authorized participants. The space is logical rather than necessarily a single machine, database or physical location. P05 guides this notion; cross-server federation is not yet a demonstrated capability of the reference environment.

### Entity server and runtime

An **entity server** realizes services for an entity environment, including persistence and access and, where supported, behaviour activation and execution. A **runtime** is the execution environment through which behaviour is performed. A server may contain or use runtimes; the distinction avoids equating a space with a single executable process.

### Participant, client and application

A **participant** is a person or computational system that interacts with the entity environment. A **client** is software using its interfaces. An **application** organizes interactions and presents useful functionality for a purpose. Applications may retain local state and domain logic; entity independence does not mean applications become unnecessary.

### Application independence

The ability of an entity's useful existence to extend beyond a particular application, with access and interpretation supported by suitable contracts. This does not imply that every application understands every entity or that the entity is independent of all software dependencies.

### AI participation

The use of AI systems to create, interpret, modify or coordinate entities, subject to authority and execution constraints. AI is a participant or capability, not a prerequisite for ordinary persistence or deterministic computation. See P09.

### Distribution and federation

**Distribution** concerns realization across multiple computational locations. **Federation** concerns coordination or interoperability among separately operated environments. Neither follows automatically from having a common logical space. Identity, access, consistency and failure semantics need explicit agreements before such capabilities can be claimed.

## 9. Governance and authority

### Governance and policy

**Governance** is the framework of rules, responsibilities and decisions governing participation and entity operations. A **policy** specifies particular conditions under which actions are permitted, constrained or refused. See P08.

### Authentication and authorization

**Authentication** establishes or verifies a claimed identity or credential. **Authorization** determines whether a requested operation is permitted. Entity identity, participant identity and authenticated execution identity are separate concepts.

### Execution authority

The permissions and constraints under which behaviour executes, including access to entities and external services. Authority to read an entity does not automatically imply authority to modify it, invoke its behaviour or delegate its capabilities. The exact policy model is an architectural commitment to develop, not a guarantee of the current server.

### Access control and isolation

**Access control** enforces policy at specified boundaries. **Isolation** limits the effects and resources accessible to an execution. Neither is guaranteed by attaching an ACL or restricting a language's builtins. The Morpheus reference implementation has documented security exclusions and inconsistent enforcement; consult SPEC-5 §§0, 3, 6 before relying on it in untrusted environments.

### Ownership and provenance

**Ownership** denotes rights or responsibilities assigned under a governance model. **Provenance** concerns evidence of origin and transformations. Neither is implied merely by possession of an identifier, a creator field or a current representation. The research programme has not yet defined a universal ownership or provenance model.

## 10. Specification and evidence

| Term | Meaning in this architecture |
|---|---|
| Principle | An architectural commitment guiding the model; not automatically an executable requirement. |
| Architecture | The intentions, boundaries and relationships that organize a system. |
| Functional design | An explanatory model of responsibilities, interactions and state transitions. |
| Specification | A versioned contract describing required observable behaviour. |
| Contract | A requirement or agreement on behaviour that relevant participants can rely upon within its scope. |
| Incidental behaviour | An implementation characteristic that is not required for compatibility. |
| Defect exclusion | An explicitly identified reference behaviour that need not be reproduced as a compatibility requirement; deviations should be recorded. |
| Conformance | Satisfaction of the applicable specified requirements, evaluated using an identified profile and evidence. |
| Conformance suite | Executable tests of the specified behaviour within a stated scope. |
| Reference implementation | A concrete realization used to exercise, explain or evaluate a contract; not necessarily its sole authority. |
| Independent reconstruction | Building an implementation from the specification and permitted conformance materials without consulting the original implementation. |
| Compatibility | The ability to satisfy the relevant shared contract in an identified usage context. |
| Portability | The ability to transfer entities or related artefacts between environments while preserving specified properties. |
| Interoperability | The ability of distinct participants or implementations to interact successfully through agreed contracts. |

Passing a finite suite supplies evidence of conformance within its tested scope, not proof of universal equivalence, security, performance or portability. The reported Morpheus reconstruction is an example of this methodology, not a certification of every aspect of the computational model. See P10 and SPEC-5 §§0, 13.

## 11. Distinctions worth preserving

| Do not conflate | Why |
|---|---|
| Entity and object | What exists versus how it is represented. |
| Identity and identifier | Conceptual continuity versus a referring value. |
| Identity and authenticity | A name is not proof that a claim is genuine. |
| Persistence and permanence | Continued existence is subject to infrastructure and lifecycle. |
| State and history | Current information need not imply retained revisions. |
| Shape and semantics | Structural validity is not shared meaning. |
| Class and enforced schema | A definition is not necessarily a universal invariant. |
| Behaviour and execution | A capability can persist while no computation is running. |
| Activation and agency | A timer or event trigger is not goal-directed reasoning. |
| Entity and agent | Many entities are passive; agents may interact with many entities. |
| Entity space and database | A space defines a logical environment; storage is a supporting service. |
| Access and authority | Permission to read is not permission to execute or modify. |
| Application independence and universal interoperability | Independent existence still requires usable interfaces and shared meaning. |
| Conformance and portability | Matching an API does not automatically transfer every dependency or artefact. |

## 12. One example, several meanings

Consider a research collector established by an AI agent to discover relevant publications. The example is illustrative, not a recorded experiment.

| Observation | Vocabulary |
|---|---|
| The collector is recognizable after its creator disconnects. | Entity, identity, persistence |
| Its JSON document contains criteria and accumulated findings. | Object, state, representation |
| It references a publication entity. | Reference, relationship |
| A refresh operation remains associated with it. | Behaviour, method or hook |
| A timer causes the refresh operation to run. | Schedule, activation, execution |
| Another client presents the findings. | Application independence, participation |
| A human or agent modifies the search criteria. | Evolution, continuity |
| A shared shape is later agreed for publication records. | Emergent structure, shape contract |
| A policy restricts who may invoke or modify the collector. | Governance, authorization, execution authority |

The collector is active and may be automatically activated. It need not be an agent: a deterministic refresh operation does not establish goal-directed behaviour. The publications it references may be entirely passive entities.

## 13. Editorial usage

Use **Zeptosphere** for the publication and **PEC** for the computational approach. Use descriptive terms for the technology, not the publication name. Expand PEC, PES and PAES at their first use in a document. Prefer *entity space* in introductory material; introduce PES and PAES where the distinction is relevant. Use British English spellings such as *behaviour*, *modelling* and *realization* consistently with the companion documents.

Prefer statements of capability to universal claims: “entities can act” rather than “all entities act”; “structure may emerge through use” rather than “schemas are obsolete”; “independent implementations have been tested” rather than “all implementations are interchangeable.” Avoid describing Zeptosphere as an operating system, established industry standard, ontology reasoner or autonomous agent platform without a separately supported qualification.

For technical writing, preserve the existing Morpheus names and literal interface identifiers. For conceptual writing, use entity terminology. Do not silently substitute entity for object in a normative API or persisted format.

## 14. Outstanding terminology decisions

| Question | Status |
|---|---|
| Whether identity has a universal scope across spaces | Open; P01 requires explicit scope rather than assuming global uniqueness. |
| When a transformation preserves identity | Open; depends on lifecycle and semantic contracts. |
| Whether PES and PAES should become distinct conformance profiles | Proposed taxonomy only. |
| Whether class entities directly define enforced schemas | Open architectural question; do not infer universal validation from existing capabilities. |
| How to measure agency and autonomy | Working vocabulary only; no formal model established. |
| How authority is delegated to automatically activated behaviour | Target governance concern; exact contract unresolved. |
| Whether object and entity require separate formal identifiers in future representations | Not specified; conceptual distinction does not mandate a new wire model. |

## 15. Maintenance and source basis

This glossary proposes a controlled vocabulary for subsequent Zeptosphere documents. It should be reviewed alongside POSITIONING and PRINCIPLES. Changes that alter an architectural commitment should be recorded explicitly rather than introduced through editorial substitution. Component wire contracts remain governed by their own versioned specifications and conformance suites.

Source basis:

- [POSITIONING.md](/downloads/foundations/POSITIONING.md), draft 0.1, especially §§3–9 and 12.
- [PRINCIPLES.md](/architecture/principles/), draft 0.1, P01–P10 and the conceptual model in §2.
- [Morpheus SPEC-5](/build/morpheus/spec/5/), especially §§0, 2–8, 10–11 and 13.

The expanded definitions of address, referent, equivalence, ownership, provenance, runtime and federation are proposed clarifications, not independently adopted requirements. No external terminology or novelty survey was conducted. The diagrams are explanatory and have not been independently render-tested. No existing documents or software contracts have been modified.

**Next companion:** `MANIFESTO.md`, translating these ideas into accessible public language without sacrificing the distinctions established here.
