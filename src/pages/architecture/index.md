---
layout: "../../layouts/Experience.astro"
title: "Architecture"
description: "Understand the computational environment, from persistent identity to execution and governance."
section: "Architecture"
status: "draft"
experience: "chapters"
chapterLabel: "Architecture"
eyebrow: "Architecture / the system"
heroNote: "The logical environment: entities, participants, execution and authority. Proposed architecture, draft 0.1."
art: false
lead: "Understand the computational environment, from persistent identity to execution and governance."
prevHref: null
prevLabel: null
nextHref: null
nextLabel: null
---
[Interactive atlas](/architecture/atlas/) · [Principles](/architecture/principles/) · [Glossary](/architecture/glossary/) · [Markdown source](/downloads/foundations/ActivePEC-ARCHITECTURE.md)

*Computing beyond applications.*

Active Persistent Entity Computing

Architecture v0.1 · December 2026

## 1. The architectural idea

Zeptosphere explores a computing environment in which digital entities exist independently of the applications that create, display or use them.

An entity can represent information, a physical thing, a relationship, a computational capability or an entirely digital construct. It has its own identity, persistent state and, where useful, associated behaviour.

Consider an AI agent investigating a research question. It creates an entity representing the question, associates it with a capability that searches for relevant publications and establishes relationships with the resulting findings.

The original agent session ends, but the research can continue. Another agent can interpret the findings. A human can explore them through an application that did not exist when the research began.

The continuity of the research is sustained by the computational environment rather than by any particular application or agent.

This leads to our central architectural question:

**What must the environment sustain so that an entity remains meaningful and usable when its creator, representation or implementation changes?**

The Zeptosphere architecture explores the responsibilities, mechanisms and relationships needed to support such an environment.

## 2. The entity

The entity is the primary architectural unit. It provides continuity between information, computation and the participants that interact with it.

### 2.1 Entity, object and referent

We distinguish three concepts:

| Concept  | Meaning                                                                                |
| -------- | -------------------------------------------------------------------------------------- |
| Entity   | An independently identifiable digital construct.                                       |
| Object   | The technical representation of an entity within an implementation.                    |
| Referent | The physical, conceptual or digital thing that an entity represents, where applicable. |

Consider a temperature sensor. The physical sensor is the referent. Its digital entity may contain observations, calibration information, location and a capability to retrieve new measurements. A JSON object may provide its technical representation.

An entity can also exist entirely within the digital environment. A research question, a mathematical conjecture or a computational capability need not represent anything external.

Multiple entities may represent the same referent, each serving a different purpose.

### 2.2 Anatomy of an entity

An entity brings together four fundamental elements:

- **Identity** — establishes which entity is being referenced.
- **State** — contains its current information.
- **Relationships** — connect it to other entities.
- **Behaviour** — optionally associates computational capabilities with it.

Identity provides continuity while state, relationships and behaviour evolve.

An entity representing a project may accumulate tasks, change its status, acquire new relationships and develop additional computational capabilities while retaining its identity.

The technical representation can evolve independently. Participants interact with the entity through representations and interfaces appropriate to their needs.

![Anatomy of an entity: identity, state, relationships and optional behaviour inside it, with the referent above, the technical object on the left and an application view on the right](/images/entity-anatomy-v2.png)

### 2.3 Identity and lifecycle

Identity is distinct from an entity's name, address or storage location. These provide ways of identifying or locating an entity within a defined scope.

Renaming an entity, changing its representation or moving it to another implementation can preserve its identity.

Entities also have lifecycles. They can be created, modified, archived, copied, merged or deliberately removed. These operations require explicit semantics, particularly where other entities depend on them.

Persistence establishes continuity beyond the lifetime of a participating application or process.

## 3. The entity space

![The entity space: applications, AI agents and programs participate in one environment, where information entities and active entities sit together, sustained by persistence, execution, governance, discovery, coordination and recovery.](/images/entity-space.png)

The entity space is the logical environment in which entities exist, interact and evolve.

It sustains their identities, state, relationships and computational capabilities while providing interfaces through which humans, applications, programs and AI agents can participate.

The architecture places entities at the centre of this environment. Applications and agents provide different ways of interacting with them.

### 3.1 Architectural responsibilities

The environment brings together a number of logical responsibilities.

| Responsibility              | Purpose                                                                                           |
| --------------------------- | ------------------------------------------------------------------------------------------------- |
| Identity and resolution     | Establish and locate entities throughout their lifecycles.                                        |
| Persistence                 | Sustain entity state independently of participating processes.                                    |
| Relationships and discovery | Connect entities and enable participants to find relevant information and capabilities.           |
| Behaviour and execution     | Associate computational capabilities with entities and provide an environment for executing them. |
| Coordination                | Initiate activities through requests, events, schedules and pending work.                         |
| Governance                  | Establish authority, permissions and operational boundaries.                                      |
| Evolution                   | Support changes to state, structure and behaviour.                                                |
| Recovery and portability    | Preserve meaningful continuity across infrastructure changes.                                     |
| Participant integration     | Enable interaction by applications, programs, humans and AI agents.                               |

These responsibilities may be provided by a single implementation or distributed across cooperating components.

### 3.2 Applications as participants

Applications remain an important part of the computing environment. They provide visual representations, specialized workflows, domain-specific interfaces and user experiences.

Their relationship with persistent information changes, however.

A notes application may create and organize entities representing notes. A research application may subsequently discover those notes and establish relationships with publications. An AI agent may analyse them and create new entities containing observations.

Each participant contributes to the same environment without necessarily owning the information on which it operates.

Replacing an application can therefore leave the underlying entities available to other participants.

### 3.3 Interaction with the space

Participants interact with the entity space through a common set of operation families:

- Discover and resolve entities.
- Read and interpret their representations.
- Create, modify and retire entities.
- Invoke associated computational capabilities.
- Establish relationships and coordinate activities.
- Define, validate and evolve structural agreements.
- Export, transfer and restore entities.

Participants can implement their own interfaces and workflows around these operations. Their ability to collaborate depends on shared meaning, compatible contracts and appropriate authority.

## 4. Active entities

Persistent information becomes computationally more interesting when behaviour can be associated with it.

An entity representing a stock may retrieve its latest market price. A weather station entity may collect observations. A project entity may evaluate its progress. A research entity may search for publications or analyse accumulated findings.

Behaviour can be implemented directly or associated through a reference to a reusable computational capability.

This introduces the possibility of an environment containing both information and the capabilities required to act on that information.

### 4.1 Behaviour, execution and agency

Several distinct concepts underpin the active entity model.

| Concept    | Meaning                                                         |
| ---------- | --------------------------------------------------------------- |
| Behaviour  | A computational capability associated with an entity.           |
| Invocation | An explicit request to exercise a capability.                   |
| Activation | The initiation of execution, including automatic triggers.      |
| Execution  | The computational activity that exercises the capability.       |
| Agency     | The ability to pursue objectives through decisions and actions. |

These distinctions allow a broad range of entities to coexist.

A note may simply contain information. A sensor entity may provide a callable refresh operation. A news collector may execute periodically. A more sophisticated construct may evaluate information and decide what actions to pursue.

An entity can possess behaviour without being an autonomous agent. Similarly, an AI agent can participate in the environment without itself being represented as a persistent entity.

### 4.2 Execution

Behaviour is associated with an entity, while execution takes place in an execution environment.

An execution brings together the entity, its associated behaviour, the initiating request or event, the required dependencies and the authority under which the operation takes place.

During execution, a capability may:

- Read or modify entity state.
- Discover and interact with other entities.
- Invoke other computational capabilities.
- Access authorized external services.
- Create new entities or relationships.
- Produce results, observations or events.

The separation between entity and execution allows a persistent capability to be exercised at different times and potentially through different execution mechanisms.

![Behaviour, execution and authority: an invocation, an event or a schedule activates an associated behaviour, which runs in an execution environment bounded by authority and acts on entity state, on other entities and on external services.](/images/behaviour-execution-authority.png)

### 4.3 Time and coordination

Persistence gives entities continuity over time. Coordination enables computational activity during that lifetime.

Three principal mechanisms initiate activity:

| Mechanism  | Example                                                  |
| ---------- | -------------------------------------------------------- |
| Invocation | A participant requests an updated market valuation.      |
| Event      | A change in one entity initiates related work elsewhere. |
| Schedule   | A collector retrieves new information periodically.      |

Pending work can also be represented within the environment, allowing activities to be deferred, coordinated or resumed.

These mechanisms enable entities to participate in ongoing computational processes beyond individual application requests or agent sessions.

Reliable coordination requires defined semantics for failures, repeated activation, concurrent changes and external effects. Such guarantees are especially important when activities affect external systems or other entities.

## 5. Structure, meaning and evolution

Conventional application development frequently begins by defining a data model. The resulting application operates on information organized according to that model.

An entity space allows a complementary approach: structure can develop through use.

### 5.1 Emergent structure

Consider a simple project entity initially containing a title and an objective.

As the project develops, participants add tasks, dates, responsibilities, progress information and relationships to documents or other projects.

A recognizable structure emerges from these interactions. When that structure becomes useful to other participants, it can be formalized as a shared agreement.

The progression is from establishing an entity, through interaction and discovery, to the definition of reusable structural contracts.

This allows exploratory work to coexist with more established information models. Entities can begin with flexible representations and acquire stronger structural requirements as dependencies develop.

![Emergent structure: an entity begins with a title and an objective, gains tasks, status, dates and relationships through use, and only when the pattern is recognised does it become a shared contract.](/images/emergent-structure.png)

### 5.2 Class entities and shared contracts

An entity can describe the expected characteristics of other entities.

Such a class entity may establish:

- Required and optional properties.
- Accepted representations and value constraints.
- Expected relationships.
- Associated computational capabilities.
- Rules for compatibility and evolution.

Representing these definitions as entities allows participants to discover, reference and potentially evolve them within the same environment.

The enforcement of a contract remains an architectural responsibility in its own right. Defining a class and ensuring that operations preserve its constraints are separate concerns.

### 5.3 Shared meaning

Interoperability requires more than a common technical representation.

| Level          | Example                                                                              |
| -------------- | ------------------------------------------------------------------------------------ |
| Representation | A value is represented as a string.                                                  |
| Structure      | A project contains a required due-date property with a defined format.               |
| Semantics      | Participants agree on what the due date represents and how it should be interpreted. |

Shared meaning becomes particularly important when independent applications and agents interact with entities they did not create.

Formal contracts, relationships, documentation and contextual information can all contribute to this understanding.

The objective is to allow structure to evolve without sacrificing the agreements on which other participants depend.

## 6. Governance and continuity

An environment containing persistent information and executable capabilities requires mechanisms that establish who may interact with entities, under what conditions and with what consequences.

Governance is part of the architecture from the outset.

### 6.1 Identity and authority

The identity of an entity establishes what is being referenced. The identity of a participant establishes who or what is requesting an operation.

Authority determines whether that operation is permitted.

The architectural model distinguishes permissions to:

- Discover an entity.
- Read its state or selected representations.
- Modify its information or relationships.
- Invoke associated behaviour.
- Configure automatic activation.
- Establish or change permissions.
- Transfer, archive or remove an entity.

Permissions may differ between participants and between entities.

A participant permitted to read an entity does not necessarily have permission to modify it or execute its behaviour.

### 6.2 Execution authority

Associated behaviour introduces a further dimension of governance: the authority under which computation takes place.

A scheduled operation may execute after the initiating participant has disconnected. A capability may interact with several entities or external services. An AI-generated operation may introduce dependencies or produce persistent changes.

The architecture therefore requires execution to take place within an explicitly established context of permissions, resource constraints and external access.

The authority to create computational behaviour is distinct from the authority to execute it.

This distinction is particularly important for AI participation, where the ability to generate executable code can develop independently of the permissions required to use it.

### 6.3 Persistence and recovery

Maintaining an entity requires more than retaining its current data.

Depending on its nature, meaningful recovery may require preserving its identity, relationships, behavioural definitions, dependencies, permissions and activation configuration.

Restoring an information entity may be straightforward. Restoring an active collector may additionally require re-establishing its execution environment, external-service access and scheduling arrangements.

Recovery should establish that the restored entity remains identifiable, interpretable and operational within its intended environment.

### 6.4 Portability

Portability extends continuity beyond a particular implementation.

The architectural ambition is to enable entities to move between compatible environments while preserving the information and capabilities that make them useful.

A portability contract must address several questions:

| Concern       | Required consideration                                   |
| ------------- | -------------------------------------------------------- |
| Identity      | Preservation or explicit remapping of identifiers.       |
| State         | Compatible and interpretable representations.            |
| Relationships | Continued resolution of relevant references.             |
| Behaviour     | Availability of executable definitions and dependencies. |
| Authority     | Transfer or re-establishment of permissions.             |
| Activation    | Recovery of scheduled or pending activities.             |
| Verification  | Evidence of successful operational continuity.           |

Persistence, interoperability and portability are related but distinct properties. Each requires appropriate contracts and verification.

![Entity portability: identity, state, relationships, behaviour and authority all travel — exported, dependency-checked, imported, activation re-established — and continuity is verified rather than assumed.](/images/entity-portability.png)

### 6.5 Distribution and federation

An entity space is a logical environment rather than a physical server.

A single server can provide such an environment. Multiple servers could cooperate to sustain a common logical space, distributing storage and computation across infrastructure.

Separately governed spaces could also interact through federation, preserving their respective authority boundaries.

Distribution and federation introduce questions of identity resolution, consistency, execution ownership, trust and recovery. Their design remains an area of architectural research.

## 7. AI as a participant

AI agents introduce an additional way of interacting with the entity space.

They can discover entities, interpret information, establish relationships, generate computational capabilities and create new entities as part of their activities.

The architectural opportunity goes beyond using AI to generate applications or analyse existing information.

**An AI agent can create persistent computational constructs that become part of the environment in which subsequent work takes place.**

These constructs can remain available to humans, applications and other agents beyond the lifetime of the original interaction.

### 7.1 A research collector

Consider a human asking an AI agent to investigate developments in a particular scientific field.

The agent creates a research entity containing the question and its context. It then establishes a collection capability, associates it with the research entity and configures periodic activation within permitted operational boundaries.

As the collector operates, it retrieves publications and creates related entities containing findings, references and observations.

A possible sequence is:

1. An agent establishes the research question.
2. It creates a collector and configures its behaviour.
3. The original interaction ends.
4. The environment periodically activates the collector.
5. Findings accumulate as persistent entities.
6. Another agent analyses the findings and establishes new relationships.
7. A human explores the resulting information through a research application.

Different computational mechanisms can contribute to this process. Collection may be deterministic, interpretation may use an AI model and presentation may be handled by a conventional application.

The research develops through the accumulated contributions of these participants.

![A persistent research scenario: the agent that creates the question ends its session, the collector keeps searching, and the publications, observations and findings remain for a later agent and for a research application.](/images/research-scenario.png)

### 7.2 From generating applications to extending environments

AI-assisted software development makes it increasingly easy to generate applications around specific requirements.

Persistent entity computing offers a complementary possibility.

| Application-oriented approach                   | Entity-oriented approach                                                |
| ----------------------------------------------- | ----------------------------------------------------------------------- |
| Generate an application.                        | Establish useful entities and relationships.                            |
| Implement functionality within the application. | Associate reusable capabilities with entities.                          |
| Define a data model.                            | Establish or progressively develop structural contracts.                |
| Maintain a software artifact.                   | Sustain and evolve a computational environment.                         |
| Use the resulting application.                  | Enable subsequent participants to interact with the resulting entities. |

The two approaches can coexist. An AI agent may generate an application to interact with entities it has already created.

The research question is whether agents can progressively construct useful computational environments through their own activities, and whether those environments can accumulate value as other participants contribute to them.

This raises questions of discovery, semantic understanding, structural evolution, authority and the management of persistent computational activity.

## 8. Experimental implementation

The Zeptosphere architecture is being explored through an experimental implementation and a growing collection of participating applications.

The implementation provides a means of investigating architectural ideas, identifying practical constraints and developing evidence for future specifications.

### 8.1 Experimental components

| Component    | Role                                                                                                                 |
| ------------ | -------------------------------------------------------------------------------------------------------------------- |
| Morpheus     | Persistent entity server providing object management, associated behaviour, coordination and maintenance facilities. |
| Fountain     | Human-facing environment for exploring and managing entities.                                                        |
| Mixer        | Script-based construction, transformation and maintenance of entities.                                               |
| Hermes       | AI agent participating through the entity-space interfaces.                                                          |
| Applications | Domain-specific interfaces for notes, news, events and other information.                                            |

These components illustrate the architectural responsibilities described above. Alternative implementations and participant environments can explore the same architectural model.

### 8.2 Architectural maturity

We distinguish three levels of maturity throughout the project:

| Status   | Meaning                                                                                         |
| -------- | ----------------------------------------------------------------------------------------------- |
| Baseline | A capability present in the experimental implementation, subject to its documented limitations. |
| Proposed | An architectural responsibility or direction being developed.                                   |
| Open     | A question for which the architectural contract remains unresolved.                             |

The following table summarizes the relationship between the current implementation and the proposed architecture.

| Area                        | Experimental baseline                                                                                                                                                      | Proposed direction                                                              |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Identity and persistence    | Explicit object identifiers and flexible JSON representations.                                                                                                             | Defined identity scopes, lifecycle semantics and representation independence.   |
| Behaviour                   | Python and JavaScript hooks with state and service access.                                                                                                                 | Governed execution with explicit dependencies, authority and isolation.         |
| Structure                   | Optional schemas and migration facilities; validation and versioning are uneven across write paths.                                                                        | Shared structural contracts enforced consistently across relevant operations.   |
| Coordination                | Event subscriptions, schedules and work processing. Scheduling state is partly in memory; durable retries, ordered delivery and exactly-once execution are not guaranteed. | Defined activation, delivery, failure and recovery semantics.                   |
| Governance                  | Credentials and access-control mechanisms. Development-mode actor identity can be caller-asserted; enforcement and execution isolation have gaps.                          | Authenticated principals, operation-specific permissions and bounded execution. |
| Recovery                    | Object export, import and verification. External dependencies, media, credentials and runtime progress require separate treatment.                                         | Verified recovery of entity state and operational capabilities.                 |
| Distribution                | Single-server environment.                                                                                                                                                 | Evaluation of distributed and federated architectures.                          |
| AI participation            | Agent integration and application experiments.                                                                                                                             | Systematic evaluation of autonomous entity creation and bounded initiative.     |
| Implementation independence | Reported reconstruction of Morpheus from its behavioural specification and tests.                                                                                          | Reproducible, versioned conformance profiles and independent implementations.   |

The current experimental environment is intended for controlled deployments. Strong security isolation, untrusted multi-tenant operation, large-scale distribution and complete operational portability remain development and research objectives.

### 8.3 Implementation independence

Zeptosphere separates architectural intent from the implementation of individual components.

Architectural principles establish the desired properties of the environment. Specifications define observable component behaviour. Conformance tests provide evidence that implementations satisfy those contracts.

Morpheus provides one realization of the architecture and a means of exploring its practical consequences.

As contracts mature, independent implementations can help distinguish essential architectural properties from incidental characteristics of a particular technology.

Detailed component designs, specifications and conformance material are maintained in the Build section.

## 9. Open architectural questions

The development of persistent entity computing raises questions across identity, semantics, execution, governance and distributed systems.

The following register identifies areas where architectural decisions require further reasoning, experimentation or specification.

| ID  | Architectural question                             | Suggested evidence                                                                        |
| --- | -------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| A01 | Identity scope, reuse and transfer                 | Lifecycle scenarios and an explicit resolution contract.                                  |
| A02 | State consistency across write paths               | Concurrent-update experiments and validation tests.                                       |
| A03 | Execution authority and isolation                  | Threat models and bounded-execution experiments.                                          |
| A04 | Evolution of shared behaviour                      | Dependency and versioning policies supported by change-impact tests.                      |
| A05 | Structural contracts and semantic interoperability | Independent participant experiments and migration tests.                                  |
| A06 | Activation and failure recovery                    | Experiments involving repeated activation, interruption and external effects.             |
| A07 | Entity and operational portability                 | Transfer and restoration of active entities with verified continuity.                     |
| A08 | Distributed placement and federation               | Explicit consistency, ownership and trust requirements.                                   |
| A09 | AI initiative                                      | Demonstration of useful, independently initiated entity creation under defined authority. |
| A10 | Conformance governance                             | Versioned specifications, reproducible tests and independent implementation evidence.     |

Several architectural tensions run through these questions:

- Flexibility and enforceable agreements.
- Independence and shared meaning.
- Active capabilities and controlled execution.
- Persistent activity and finite computational resources.
- Local simplicity and distributed resilience.

The appropriate balance depends on the nature of the entities, their participants and the guarantees required by their use.

The architecture will evolve through the exploration of these questions, supported by experimental implementations and observable evidence.

---

Zeptosphere investigates an environment in which information and computational capabilities can exist, evolve and remain useful beyond the applications and processes that originally created them.

The entity is its organizing unit.

The entity space provides its continuity.

Humans, applications and AI agents participate in its evolution.
