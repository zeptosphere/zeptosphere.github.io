# Positioning: persistent entity computing

**Active Persistent Entity Computing**  
Foundational document · Draft 0.1 · 9 December 2026  
Status: proposed editorial and strategic positioning; non-normative

> **Computing beyond applications.**
>
> Identity persists. State evolves. Entities can act.

## 1. The proposition

Zeptosphere is an open research publication exploring a computational model in which persistent digital entities, rather than applications, are the primary organizing units of a digital environment.

An entity has an identity and state that can continue to exist independently of the particular application or agent that creates it. It may possess relationships, executable behaviour and mechanisms for responding to events or changes in its environment.

Applications become ways of interacting with entities. Agents become participants capable of discovering, creating and transforming them. Infrastructure sustains their existence and provides the services through which they can act.

The central idea is not to eliminate applications. It is to change their relationship with the digital things they manipulate.

## 2. Why explore this now?

A large part of contemporary computing is organized around applications. Information is frequently modelled, stored and governed within the boundaries of a particular application or service. Sharing that information across those boundaries requires agreements, interfaces and sometimes duplication or migration.

Many technologies already address aspects of this problem: shared databases, linked data, persistent objects, distributed systems, messaging, service-oriented architectures and coordination spaces. This work builds on a landscape of established ideas. It does not claim that application independence or executable persistent objects are unprecedented.

The new context is the increasing ability of AI systems to generate software, interpret information and perform computational tasks. If applications can be generated and replaced more readily, it becomes worth asking which aspects of a digital system should remain stable while its software changes.

The model proposes that the entities themselves can provide part of that continuity. A generated application need not establish a new world of information each time. It can interact with an existing entity environment. An agent need not retain all its useful work inside a conversation or its own memory; it can establish durable entities that other participants can subsequently access and use.

This is a research proposition with practical engineering consequences, not a prediction that all software will adopt this model.

## 3. What is an entity?

An entity is an independently identifiable digital construct. Its identity distinguishes it from other entities and is not reducible to the current values of its properties.

An entity can represent information, a physical thing, a task, a computational capability, an AI-assisted process, a definition or a collection. It need not represent an independently existing physical thing. Nor does it need to execute code to qualify as an entity.

In our terminology, the entity is the conceptual unit. An object is a technical representation through which an implementation stores, accesses or manipulates that entity. The present reference environment uses JSON objects with identity fields, domain properties and optional executable hooks. That representation is a design choice, not the full definition of an entity.

| Dimension | Meaning |
|---|---|
| Identity | What distinguishes this entity from another |
| State | Information associated with it at a given time |
| Persistence | Continuity across application and execution lifetimes |
| Relationships | References to other identifiable entities |
| Behaviour | Optional computational capabilities associated with the entity |
| Governance | Rules governing access, modification and execution |

Persistence does not imply immortality, permanent availability or immutable state. Entities may be deleted, storage may fail and access may be restricted. Continuity requires suitable infrastructure and lifecycle policies.

## 4. A change of emphasis

```mermaid
flowchart TB
    subgraph A[Application-centred arrangement]
        A1[Application A] --> D1[(Application data A)]
        A2[Application B] --> D2[(Application data B)]
        A3[Agent] --> D3[(Agent state)]
    end
    subgraph B[Entity-centred arrangement]
        B1[Application A] --> S
        B2[Application B] --> S
        B3[Agent] --> S
        S[Entity interfaces] --> E[(Persistent entity space)]
        E <--> X[Behaviour execution]
    end
```

This diagram contrasts organizing principles, not mutually exclusive software architectures. Conventional applications may already share infrastructure, and an entity-centred application may still maintain local state.

The question is which boundary is treated as primary. In persistent entity computing, an entity's useful existence is intended not to depend on one particular client application. Its state and available behaviour can be accessed through agreed interfaces, subject to authorization.

## 5. What makes the model interesting?

### 5.1 Independent existence

A note created in one interface can be read by another or processed by an authorized agent without first exporting it into an unrelated application database. Its identity provides a point of continuity.

### 5.2 Behaviour associated with persistent state

An entity may carry executable behaviour or refer to shared behaviour. For example, an information collector can contain its search criteria, accumulated results and an operation that refreshes those results. A scheduler or event mechanism may activate that operation after the original creator is no longer present.

This does not mean that each entity runs as an independent process or possesses agency. The infrastructure mediates execution, and the entity's behaviour may be entirely deterministic.

### 5.3 Structure that can evolve

A collection of project entities can begin with little more than descriptions. Dates, statuses, responsibilities and relationships can be introduced as needs become apparent. Applications can subsequently be generated or adapted around the developing structure.

This is an opportunity to defer some modelling decisions, not a promise that modelling becomes unnecessary. Interoperability, validation, shared meaning and migration still require explicit agreements. Where reliable shapes are needed, class or schema contracts can constrain interaction.

### 5.4 AI as a participant, not a prerequisite

An AI system can create entities, interpret their state, propose behaviour and coordinate tasks. The entity environment need not itself depend on AI for ordinary storage, retrieval or deterministic execution.

The ambition is to make useful computational artefacts available beyond the lifetime of a particular agent, model or conversation. This requires explicit permissions, safe execution and appropriate oversight; it does not follow automatically from persistence.

### 5.5 Software that can be replaced

The same philosophy applies to the infrastructure itself. If observable behaviour is defined by a sufficiently precise specification and conformance suite, independently generated implementations can be tested against a shared contract.

The software remains essential to operation. What becomes less dependent on a particular codebase is the definition of the technology.

## 6. The terminology and its hierarchy

| Term | Proposed role |
|---|---|
| Persistent Entity Computing (PEC) | The computational approach organized around persistent entities |
| Zeptosphere | The publication exploring PEC and executable entity behaviour |
| Persistent Entity Space (PES) | An environment providing persistent identity, state and entity access |
| Persistent Active Entity Space (PAES) | A PES additionally supporting associated executable behaviour |
| Entity server | Infrastructure realizing entity-space services |
| Entity object | A technical representation of an entity |

```mermaid
flowchart TD
    P[Persistent Entity Computing] --> S[Persistent Entity Space]
    S --> A[Persistent Active Entity Space]
    A --> R[Entity server implementations]
    I[research initiative] -. develops and publishes .-> P
    I -. specifies and tests .-> A
```

The hierarchy is provisional vocabulary, not yet a formal classification. In particular, active behaviour is a capability of the environment and of appropriately configured entities, not a requirement that every entity be active.

## 7. Position relative to existing technologies

Persistent entity computing is best understood by its organizing model rather than by opposition to established technologies.

| Technology family | Typical emphasis | Relationship to persistent entity computing |
|---|---|---|
| Databases | Durable storage and querying | Can provide persistence beneath an entity environment |
| Object-oriented programming | State and behaviour encapsulation | Provides useful implementation concepts, but does not by itself establish application-independent entity lifetimes |
| Knowledge graphs and ontologies | Identity, relationships and semantics | Complement entity representation and shared meaning; this research additionally explores executable behaviour |
| Actor and coordination systems | Independent computation and interaction | Provide relevant precedents for activation, messaging and shared spaces |
| Agent frameworks | Reasoning, task execution and orchestration | Agents can participate in an entity environment; not every entity is an agent |
| Application platforms | Building and operating applications | Applications can be clients of an entity environment |

These are broad comparisons, not exhaustive definitions or claims of superiority. Existing systems can combine many of these capabilities. Establishing what is distinctive about this approach requires comparative research and demonstrable use cases.

## 8. Evidence and maturity

This research emerges from an experimental project previously called Sodea. The project is not starting from a purely conceptual proposal.

| Area | Present evidence or status |
|---|---|
| Persistent entities | A working object server, Morpheus, supports identity, state and storage |
| Independent clients | Notes and other experimental applications interact with the same server infrastructure |
| Active behaviour | Hooks, shared hook references, events, schedules and external-service access are implemented |
| AI interaction | Hermes has interacted with the space and assisted in creating applications and objects |
| Incremental structure | Open object shapes support experimentation; general-purpose emergent schema evolution remains a research direction |
| Implementation independence | A source-derived server specification has been iteratively refined through reconstruction experiments; the user reports a working independent implementation from SPEC-5 |
| Distributed entity spaces | Architectural ambition, not an established implementation capability |
| Strong execution isolation and governance | Areas requiring further engineering and verification |

The reconstruction result is evidence of compatibility within the exercised test domain, not proof of exhaustive specification completeness. The exact test profile and results should accompany any public claim of conformance.

### Engineering baseline

The existing Morpheus architecture, functional design and SPEC-5 are retained as component-level engineering assets. This positioning document neither renames their wire identifiers nor changes their normative contracts.

The project should publish repeatable demonstrations, explicit limitations and dated results as evidence accumulates. Claims about scale, security, performance, interoperability or autonomy should be tied to measurable experiments.

## 9. Scope and non-goals

This is an initiative to explore, specify and realize entity-centric computation. It is not currently positioned as:

- A replacement operating system, universal database or mandatory application platform.
- An ontology reasoner or a claim that entity representation automatically establishes shared semantics.
- An AI product or framework requiring a particular model provider.
- A guarantee of autonomous, trustworthy or secure execution merely because entities are persistent.
- A formally adopted industry standard or an assertion of exclusive intellectual ownership over the underlying ideas.
- A commercial product with fixed pricing, service guarantees or a prescribed corporate identity.

These boundaries keep the proposition focused while allowing future implementations and research to develop independently.

## 10. Who is it for?

| Audience | Reason to engage |
|---|---|
| Curious readers | Understand a different way of organizing digital information and behaviour |
| Architects and engineers | Examine the model, its contracts and architectural trade-offs |
| Application designers and domain experts | Explore useful entities and workflows without starting from a fixed application boundary |
| AI practitioners | Experiment with durable artefacts and agent interaction beyond individual sessions |
| Researchers | Investigate identity, persistence, coordination, schema evolution and computation |
| Implementers | Develop and test independent realizations of the specifications |

Contribution is not restricted to writing code. Conceptual criticism, experimental design, domain modelling, documentation and conformance work are legitimate forms of participation.

## 11. The initiative and its publications

Zeptosphere is the public-facing publication identity, separate from individual software implementations and any future commercial organization.

The intended publication home is `zeptosphere.org`, subject to registration and name clearance. The project should maintain authoritative, version-controlled documents and make them accessible both as human-readable pages and as raw technical artefacts.

| Publication layer | Purpose |
|---|---|
| Start here | Accessible explanations, examples and motivations |
| Architecture | Principles, system boundaries and design rationale |
| Functional design | Models, interactions and processing flows |
| Specifications | Precise, observable implementation contracts |
| Conformance | Executable tests and reproducible evidence |
| Research journal | Experiments, findings, failures and open questions |
| Implementations | References to software realizing particular contracts |

The normative specifications, rather than this positioning document, define compatibility. The conformance profile and specification version must be identified when an implementation claims compatibility.

Openness is an intended direction. Public repository access, licensing and contribution governance must be established before making specific claims about rights, participation or standardization.

## 12. Editorial identity

The public language should combine intellectual curiosity with engineering precision. Lead with an understandable question or example; introduce specialist terminology when it becomes useful. Make diagrams explanatory, not decorative. Distinguish observed behaviour, proposed design and open research questions.

### Message hierarchy

| Context | Proposed wording |
|---|---|
| Publication name | Zeptosphere |
| Subject | Persistent entity computing and active entity spaces |
| Homepage headline | Computing beyond applications. |
| Philosophical statement | Identity persists. State evolves. Entities can act. |
| One-sentence description | An open technology initiative exploring persistent digital entities with evolving state and optional executable behaviour, independent of particular applications. |
| Technical description | An initiative developing architectures, observable specifications and conformance methods for persistent, execution-capable entity environments. |

The wording “entities can act” is intentional: it describes a capability without implying that every entity is active or autonomous.

### Proposed homepage introduction

> Most of our digital world is organized around applications. We explore a different starting point: the things that exist within it.
>
> Imagine digital entities with identities of their own, information that can evolve, and behaviour that can be activated when needed. Applications and AI agents can interact with those entities without being the sole reason for their existence.
>
> Zeptosphere is an open research publication investigating that possibility through working software, published architectures, precise specifications and independent implementations.
>
> Start with the ideas. Explore the experiments. Examine the technology. Help shape what comes next.

### Language to avoid

Avoid unqualified claims such as “the first persistent entity architecture,” “fully autonomous objects,” “universal interoperability,” “secure by design,” or “AI proves the specification is complete.” Where a stronger claim becomes justified, publish the evidence and its scope.

## 13. Research questions

The initiative should be shaped by questions that can lead to experiments, rather than a predetermined narrative of success.

- What information and behaviour should remain associated with an entity as applications change?
- How can identities and references survive migration between implementations or environments?
- When should structure emerge through interaction, and when should it be specified in advance?
- What distinguishes a persistent active entity from an agent, an actor or a service?
- How can entity behaviour be executed with appropriate trust boundaries and resource controls?
- How can many entities coordinate without unbounded cascades, conflicting updates or excessive operational cost?
- What would it take to realize a coherent entity space across multiple servers?
- How far can independent reconstruction establish specification quality and implementation portability?

The value of Zeptosphere will depend on the answers we discover and the systems we can demonstrate, not on the novelty of the name.

## 14. Decisions and unresolved matters

| Item | Status |
|---|---|
| Zeptosphere as publication name | Proposed publication identity |
| PEC as the underlying term; entity versus object distinction | Agreed direction |
| Sodea as historical experimental context | Proposed editorial convention |
| Existing component names and protocols | Preserve until a deliberate migration is agreed |
| zeptosphere.org as intended publication home | Intended; registration not verified here |
| Trademark and namespace clearance | Outstanding |
| PES/PAES taxonomy and glossary wording | Proposed; refine in the principles and glossary documents |
| Headline and editorial statement | Proposed |
| Open licensing and governance | To be decided |
| Public conformance evidence and comparative historical research | To be assembled |

## 15. Companion documents

This document is the starting point for the Zeptosphere publication framework. It should inform, but not duplicate:

- `PRINCIPLES.md` — foundational propositions and their consequences.
- `GLOSSARY.md` — canonical terminology and distinctions.
- `MANIFESTO.md` — a public-facing expression of the ideas and ambitions.
- Entity-space architecture — realization of the principles across components.
- `WEBSITE-BRIEF.md` — information architecture, editorial experience and publication objectives.
- `DESIGN-SYSTEM.md` — visual language and presentation conventions.

Source basis: the project discussions and the existing Morpheus architecture and SPEC-5, inspected for this draft. Reported experimental outcomes are not independently reproduced here. The diagrams, terminology hierarchy and editorial positioning are proposed syntheses, not additional technical requirements.
