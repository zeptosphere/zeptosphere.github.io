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

**Active Persistent Entity Computing**  
Foundational document · Draft 0.1 · 9 December 2026  
Status: proposed logical architecture; explanatory, not a component conformance specification

> Computing beyond applications.

## 1. Purpose and reading map

We explore a computing environment in which persistent digital entities are the primary organizing units of information and associated behaviour. Applications, conventional programs and AI agents participate in that environment rather than defining the lifetime of everything within it.

This document describes the architecture of that environment, not the architecture of a particular server. It follows [POSITIONING.md](/downloads/foundations/POSITIONING.md), [PRINCIPLES.md](/architecture/principles/) and [GLOSSARY.md](/architecture/glossary/). The [manifesto](/start/manifesto/) provides the accessible introduction. The existing Morpheus architecture and functional design describe a concrete realization; [Morpheus SPEC-5](/build/morpheus/spec/5/) governs its compatibility profile.

The architectural question is: **what must be sustained by the environment so that an entity remains meaningful and usable when its creator, representation or implementation changes?**

Three statuses are used throughout:

| Status | Meaning |
|---|---|
| Baseline | Present in the existing Morpheus/Sodea engineering baseline, subject to its documented limitations |
| Proposed | A logical responsibility or architectural commitment, not an assertion of implemented behaviour |
| Open | A question whose contract or design has not yet been settled |

Diagrams express responsibilities and relationships. They do not prescribe a network topology, process boundary, storage engine or wire protocol. All normative component behaviour remains in the relevant specifications.

## 2. Architectural overview

The architecture has three distinct concerns: the participants that use the environment, the entity model that gives it meaning, and the infrastructure that sustains it. Neither an application nor an AI agent is privileged as the organizing centre.

```mermaid
flowchart TB
    subgraph Participants[Participants]
        H[Human through application]
        A[AI agent]
        P[Program or script]
    end
    H --> I[Entity interaction interface]
    A --> I
    P --> I
    subgraph Space[Logical entity space]
        I --> E[Identity, state and relationships]
        I --> B[Associated behaviour]
        B --> X[Execution and activation]
        X --> E
        G[Governance and authority] -. governs .-> I
        G -. governs .-> X
        E --> D[Persistence and lifecycle]
        C[Coordination and discovery] --> X
        C --> E
    end
    X --> W[External services and information]
    D --> R[Storage and recovery infrastructure]
```

The space is a logical environment: it is not synonymous with a database, a physical machine or an unrestricted global namespace. The interaction interface gives participants a way to resolve and operate on entities. Persistence sustains their state; execution supplies active capabilities; governance constrains both. Coordination makes interactions possible beyond a single direct request.

### 2.1 Responsibilities

| Responsibility | Architectural purpose | Related principles |
|---|---|---|
| Identity and resolution | Recognize the same entity across changes and locate its representation | P01, P03, P05 |
| Persistence and lifecycle | Sustain existence beyond client participation and manage deliberate change or removal | P02, P03 |
| Relationship and discovery | Find and connect entities across client boundaries | P05, P06 |
| Behaviour and execution | Associate and exercise computational capabilities | P04, P07 |
| Coordination | Initiate operations by requests, events, schedules or work | P04, P07 |
| Governance | Determine permitted participation, state change and execution | P08 |
| Evolution and compatibility | Manage changing shapes and behaviour contracts | P03, P06, P10 |
| Participant integration | Enable conventional and AI clients without dependency on either | P05, P09 |
| Recovery and interchange | Preserve meaningful continuity when infrastructure changes | P01–P04, P10 |

These are logical responsibilities, not nine mandatory deployable services. A single server can fulfill several of them; a distributed implementation may allocate them differently.

## 3. The entity model

### 3.1 Entity, object and referent

An entity is an independently identifiable digital construct. An object is its technical representation. A referent, when there is one, is what the entity represents. For example, a physical sensor is a referent; its digital entity may hold observations and refresh behaviour; a JSON object can encode that entity.

```mermaid
flowchart LR
    R[Physical or conceptual referent] -. represented by .-> E[Entity]
    E --> I[Identity]
    E --> S[State]
    E --> L[Relationships]
    E --> B[Optional behaviour]
    O[Technical object] -. encodes .-> E
    V[Application view] -. presents .-> E
```

An entity may have no external referent at all: a research question, a software capability or a class definition can be a digital construct in its own right. Conversely, multiple entities may represent the same referent for different purposes. Identity does not establish semantic equivalence or truth.

Following PRINCIPLES §2, the explanatory model is

$$E_i(t)=(i,S_i(t),R_i(t),B_i(t)).$$

Here identity $i$ is distinguished from changing state, relationships and optional behaviour. Policy and execution context govern the operations on the entity. The notation implies neither continuous execution nor retention of every previous state. It is not a storage schema.

### 3.2 Identity, naming and continuity

An identifier is a value used to refer to an identity within a defined scope. Names and addresses help participants locate entities but are not necessarily identities. A change of name, storage location or representation need not imply a change of identity.

```mermaid
flowchart LR
    A[Participant reference] --> R[Resolution]
    N[Name or alias] --> R
    I[Identifier] --> R
    R --> E[Entity identity in scope]
    E --> O[Current representation]
    O -. representation may change .-> O2[Later representation]
    E --> O2
```

The baseline uses explicit object IDs and human-readable slugs. Its alias rules are implementation-specific and do not establish global identity resolution. The proposed architecture requires a defined identity scope, while global identifier allocation, name uniqueness across spaces and transfer between authorities remain open.

Persistence means continuity beyond a participating process, not immortality. Deletion, retention, recreation, copying, merging and splitting require explicit semantics. A copy need not be the same entity; two equal documents need not denote the same identity. The architecture does not yet decide whether deleted identities can be reused or what references to removed entities should resolve to.

## 4. Entity space and participation

PEC names the computational approach; a persistent entity space (PES) is its supporting logical environment. A persistent active entity space (PAES) is a PES that additionally supports associated executable behaviour. The latter is not a space restricted to active entities.

```mermaid
flowchart TB
    PEC[Persistent Entity Computing] --> PES[Persistent Entity Space]
    PES --> PAES[Execution-capable entity space]
    PAES --> P[Passive entities]
    PAES --> A[Active entities]
    PAES --> C[Class and collection entities]
```

These are proposed conceptual distinctions, not separate wire-level profiles. For introductory material, the simpler term *entity space* is sufficient.

### 4.1 Applications as participants

An application can provide a view, a specialized workflow or a domain-specific interface. It can maintain its own temporary state or local preferences. It need not surrender every responsibility to the space. The relevant distinction is that the identity and persistent state of shared entities need not be owned by that application.

```mermaid
sequenceDiagram
    participant A as Creating application
    participant S as Entity space
    participant B as Independent participant
    A->>S: Create entity and establish identity
    S-->>A: Acknowledge persistence
    Note over A,S: Creating application stops participating
    B->>S: Resolve identity and request state
    S-->>B: Authorized representation
    B->>S: Request permitted modification
    S-->>B: Result
```

This illustrates P02 and P05. The later participant needs adequate semantic knowledge and authority; shared storage alone does not ensure intelligible reuse. A common logical environment does not imply public access or universal agreement about meaning.

### 4.2 Interaction surface

A complete interaction model needs to address the following families of operations. The table states architectural roles; exact requests, status codes, response envelopes and ordering belong in a future entity-space interface contract or the existing Morpheus contract as appropriate.

| Operation family | Purpose |
|---|---|
| Resolve and discover | Find an entity by a reference or locate relevant entities by criteria |
| Read and represent | Obtain authorized state or an appropriate representation |
| Create, change and retire | Manage persistent lifecycle and state |
| Invoke | Request an associated computational capability |
| Coordinate | Publish or consume events; arrange activation or work |
| Validate and migrate | Establish or evolve shared structural contracts |
| Export and restore | Transfer representations and associated dependencies under explicit policy |

The baseline realizes many of these through HTTP routes, hooks and backup tooling. No new endpoint is defined here. In particular, semantic discovery and cross-space operations are not implied by the existence of a collection endpoint.

## 5. Behaviour and execution

Behaviour is associated with an entity; execution takes place in an execution environment. This separation is important. An entity carrying code is not itself a continuously running process. Nor must the implementation store code physically inside every object. A reference to a reusable operation can express the association.

```mermaid
flowchart TB
    E[Entity] --> S[Persistent state]
    E --> B[Behaviour definition or reference]
    T[Activation request] --> X[Execution environment]
    B --> X
    G[Execution authority and limits] -. constrains .-> X
    X --> S
    X --> O[Other authorized entities]
    X --> W[External service]
    X --> Q[Result or failure]
```

### 5.1 Capability, activation and agency

| Concept | Meaning |
|---|---|
| Behaviour | Capability associated with an entity |
| Invocation | Explicit request to exercise a capability |
| Activation | Initiation of execution, including automatic triggers |
| Execution | Actual computational activity |
| Agency | Capacity to pursue goals through decisions and actions |

A passive entity can be fully useful. A callable entity may never be invoked. A scheduled collector can act without being an agent. A goal-directed AI agent can participate from outside the space without itself being a persistent entity. These distinctions follow P07 and P09.

### 5.2 Execution context

A proposed execution architecture separates the subject entity, behaviour definition, initiating event or request, execution authority, dependencies and result. This permits reasoning about what a behaviour may do without confusing the entity's identity with the identity of the caller.

```mermaid
sequenceDiagram
    participant P as Participant or trigger
    participant X as Execution environment
    participant G as Policy service
    participant E as Entity state
    participant W as External dependency
    P->>X: Request activation
    X->>G: Determine permitted execution context
    G-->>X: Decision and constraints
    alt Authorized
        X->>E: Resolve behaviour and state
        E-->>X: Required representation
        opt External operation permitted
            X->>W: Request service
            W-->>X: Result
        end
        X->>E: Request permitted state transition
        X-->>P: Result or failure
    else Refused
        X-->>P: Refusal
    end
```

This is a target logical flow, not a trace of current Morpheus. The current hooks expose state and service helpers, and direct hook saves do not follow the same validation and versioning path as HTTP writes. The baseline does not provide a hardened sandbox or a complete execution-principal model. Future authority, isolation, resource budgeting, dependency pinning, side-effect handling and cancellation contracts remain to be established.

## 6. Time, coordination and continuity

Persistence gives the entity a lifetime. Coordination gives the environment ways to initiate computation during that lifetime. The architecture distinguishes three common sources of activation.

```mermaid
flowchart LR
    A[Explicit invocation] --> X[Activation]
    B[Matching event] --> X
    C[Schedule or pending work] --> X
    X --> E[Associated behaviour]
    E --> R[Result or state change]
    E -. optional publication .-> B
```

An event records or communicates something relevant to participants; a subscription expresses interest in a class of events; a schedule expresses a temporal activation condition; work represents a pending computational task. Exact guarantees depend on the execution and coordination contract.

The baseline supports event subscriptions, scheduled hooks and a work processor. It is not a durable distributed messaging or workflow system. In-memory scheduling state and synchronous event processing must not be interpreted as guarantees of exactly-once execution, ordered delivery, durable retries or recovery of in-flight work.

For a future coordination profile, each activation mechanism needs an explicit answer to: who owns the activation, what happens when the same activation arrives twice, what state is committed before an external effect, and what happens after a crash? These are open questions, not implementation instructions.

## 7. Structure, meaning and evolution

An entity environment can support useful state before every domain property has been formalized. This is not a rejection of schemas. It changes when and where structural contracts become necessary.

```mermaid
flowchart LR
    A[Establish entity] --> B[Interact and evolve]
    B --> C[Identify shared meaning and shape]
    C --> D{Shared contract needed?}
    D -->|Not yet| B
    D -->|Yes| E[Define shape or behaviour contract]
    E --> F[Validate or migrate]
    F --> B
```

An individual participant might initially create a research task with a title and a question. Later it may add a status, sources, a review date and links to findings. When another application depends on these properties, a shared shape contract becomes valuable. A class entity can represent such a definition, but a class definition and enforcement of its constraints are different things.

Three levels of agreement must be kept distinct:

| Level | Example | What it does not ensure |
|---|---|---|
| Representation | A field contains a string | What the string means |
| Shape | A due-date field is required and has a defined format | That the date is correct or actionable |
| Semantics | Participants agree what the due date denotes | That a process will actually meet it |

The Morpheus baseline has schema validation for HTTP PUT, direct storage paths that can bypass it, and migration preview/apply/undo operations. It does not enforce universal entity invariants. Class entities and inferred structure remain areas for architectural development. No automatic schema inference or ontology reasoning is promised by this architecture.

A future contract should define which operations preserve a declared shape, how incompatible versions are negotiated, and what changes preserve identity. The aim is to make structural evolution deliberate where others depend on it, without requiring every experimental entity to conform to a fully specified domain model from birth.

## 8. Governance and trust boundaries

An environment shared by independent participants needs more than addressability. It needs a meaningful distinction between knowing an identity and possessing authority to act on it. P08 is a target principle, not a claim about the security guarantees of the current server.

```mermaid
flowchart TB
    subgraph Outside[Participant and external boundary]
        P[Human, application or agent]
        W[External API or model]
    end
    P --> A[Authentication]
    A --> Z[Operation authorization]
    subgraph Inside[Entity environment]
        Z --> R[Read or state transition]
        Z --> X[Execution admission]
        X --> L[Execution authority and isolation]
        L --> R
        R --> D[Persistent entity state]
        L --> F[Controlled external access]
    end
    F --> W
```

Governance must consider at least the following distinct questions: who is the participant, what may it discover or read, what may it change, what behaviour may it activate, and under whose authority does that behaviour subsequently act? A scheduled invocation has no live client by default, so its execution authority cannot simply be inferred from an incoming HTTP request.

The baseline has credential and ACL mechanisms, but the development-mode `X-Actor` header is caller-asserted; endpoint enforcement and execution isolation have documented gaps. Collection projection is not a general confidentiality guarantee. The baseline should therefore be treated as a controlled deployment, not as evidence of safe untrusted multi-tenant operation.

Proposed governance work includes authenticated principals, operation-specific permissions, least-authority execution, external-service restrictions, provenance and revocation. None is claimed to be fully implemented. The exact policy model, ownership semantics, secret handling and audit obligations remain open. In particular, generated behaviour must not acquire authority merely because an AI produced it.

## 9. Persistence, recovery and portability

Application independence depends on more than retaining a JSON document. To preserve meaningful continuity across infrastructure changes, an entity may require its identifier, state, relationships, behaviour definitions and dependencies, together with the policies that make its operations legitimate.

```mermaid
flowchart LR
    subgraph Source[Source environment]
        E[Entity representations]
        B[Behaviour and dependencies]
        P[Policy and operational context]
    end
    E --> M[Portable export and manifest]
    B --> M
    P -. authorized transfer or reprovision .-> M
    M --> V[Verify and resolve dependencies]
    V --> T[Target environment]
    T --> C[Check identity and behavioural continuity]
```

The diagram expresses the target portability problem, not an existing complete export format. Morpheus backup bundles preserve object records through an export/import and verification procedure; media bytes, external schemas, credentials, runtime scheduling progress and other deployment dependencies need separate treatment. Backup of objects is not equivalent to full operational recovery.

| Concern | Question for a portability contract |
|---|---|
| Identity | Is the identifier preserved or explicitly remapped? |
| State and references | Are relationships still resolvable and current state interpretable? |
| Behaviour | Are executable definitions and dependencies available and compatible? |
| Authority | Which policies transfer, and which permissions require re-establishment? |
| Activation | Which schedules or pending operations resume, and how are duplicate effects prevented? |
| Verification | What evidence establishes successful restoration? |

Persistence, conformance and portability are related but independent properties. Two servers can satisfy the same API contract without automatically exchanging every entity, and an entity can be imported without every external capability being operational. Full portability should therefore be specified and tested separately.

## 10. From a single space to multiple servers

A logical entity space can be realized by one server. This is the current experimental starting point. Multiple servers could eventually realize a shared logical space or connect distinct spaces through federation. These are different architectural choices.

```mermaid
flowchart TB
    subgraph Single[Baseline: one server]
        C1[Participants] --> S1[Entity server]
        S1 --> D1[(Local persistent state)]
    end
    subgraph Distributed[Possible future: one logical space]
        C2[Participants] --> I[Logical interaction and resolution]
        I --> S2[Server A]
        I --> S3[Server B]
        S2 -. proposed coordination .-> S3
    end
    subgraph Federated[Possible future: distinct spaces]
        F1[Space A and authority] -. negotiated interaction .-> F2[Space B and authority]
    end
```

Distribution concerns placement and execution across infrastructure. Federation concerns interaction across separately governed spaces. A deployment might use either or both. Neither follows automatically from storing objects in a shared database or exposing HTTP endpoints.

Before choosing a distributed implementation, we need requirements for identity scope, authoritative placement, resolution, write conflicts, behaviour dependencies, execution ownership, event routing, partitions and recovery. The desired scale of a space is an experimental question: a million entities or large numbers of active processes are not demonstrated capabilities in the supplied baseline. No consistency algorithm, replication scheme or federation protocol is selected here.

## 11. AI as a participant

An agent can create persistent entities that remain useful beyond its session. It can interpret state, add relationships, formulate operations and configure bounded activation. Other participants can continue the work. This is a more durable arrangement than requiring all relevant context to be reconstructed from a conversation, but its benefits depend on semantic agreement, authority and reliable persistence.

### 11.1 Illustrative scenario: a research collector

```mermaid
sequenceDiagram
    participant A as Creating agent
    participant S as Entity space
    participant T as Scheduler
    participant W as Search service
    participant U as Later application
    A->>S: Create question, collector and relationships
    A->>S: Associate bounded refresh behaviour and schedule
    Note over A,S: Agent session ends
    T->>S: Activate collector when due
    S->>W: Execute permitted search
    W-->>S: Observations
    S->>S: Update collector or related findings
    U->>S: Read results and unresolved questions
    S-->>U: Authorized persistent state
```

This is an explanatory scenario inspired by the existing event-search and information-collection experiments, not a captured trace. The particular activation and authority contracts depend on the implementation. A deterministic collector need not be a goal-directed agent; model calls are optional. An agent's initiative must be governed independently of its ability to generate executable code.

Possible experiments include replacing the original application, using a second agent to interpret the resulting entities, comparing explicit versus emergent shape contracts, and restoring a collector in a new environment. Each experiment should specify its success criteria and distinguish observed behaviour from extrapolation.

## 12. Mapping to the experimental implementation

Persistent entity computing is the architectural proposition explored in this publication. Sodea is the experimental environment from which it emerged. The existing components illustrate responsibilities without defining them exclusively.

| Component | Present role | Architectural interpretation |
|---|---|---|
| Morpheus | Persistent object server with CRUD, hooks, coordination and maintenance facilities | Experimental realization of an active entity space |
| Fountain | Object editor | Human-facing entity participant |
| Mixer | Script engine | Programmatic construction and maintenance participant |
| Hermes integration | Agent using the space through interfaces | AI participation |
| Notes, news and event applications | Domain-specific presentations and interactions | Independent application participants |
| SPEC-5 and conformance suite | Behavioural reconstruction contract and executable checks | Implementation-independent engineering baseline |

The component names are retained for traceability. No existing namespace, identifier, route or persisted object is renamed by this document. Client applications remain outside the Morpheus server reconstruction scope.

| Capability | Baseline evidence or limitation | Proposed direction |
|---|---|---|
| Persistent identity and flexible state | Object IDs and open JSON representation | Explicit identity lifecycle and representation independence |
| Associated behaviour | Python/JavaScript hooks and references | Governed, dependency-aware execution |
| Shared environment | Single-server interaction surface | Interoperability and potentially federation |
| Evolving shape | Optional type schemas and migrations, uneven write-path enforcement | Explicit shared shape and evolution contracts |
| Coordination | Events, schedules and work | Defined failure, delivery and recovery semantics |
| Governance | Credentials and ACL mechanisms with known gaps | Stronger principal and authority model |
| Portability | Object backup bundles, incomplete deployment capture | Verified entity and operational continuity |
| AI participation | Reported agent and application experiments | Bounded initiative and repeatable evaluation |
| Implementation independence | Reported successful reconstruction from SPEC-5 | Reproducible, versioned conformance profiles |

## 13. Implementation-independent engineering

The technology must not be identified solely with one server's source code. P10 establishes the separation between intention, design, contract, verification and execution.

```mermaid
flowchart TB
    P[Positioning, principles and glossary] --> A[entity-space architecture]
    A --> D[Component architecture and functional design]
    D --> S[Versioned observable specification]
    S --> T[Conformance suite]
    S --> I[Independent implementation]
    I --> T
    T --> R[Classify differences]
    R -. specification gap .-> S
    R -. implementation error .-> I
    Q[Decision and uncertainty registers] -. inform .-> A
    Q -. inform .-> S
```

The reported reconstruction of Morpheus from SPEC-5 demonstrates the usefulness of this method within the tested domain. It does not establish coverage of every configuration or security property. The exact successful suite revision and logs have not been independently verified here.

A specification should expose observable requirements, explicit refusal semantics, known uncertainties and the exact judgment profile. Incidental implementation details and defects do not become architectural commitments merely because they occur in a reference implementation. The declared conformance suite arbitrates the judged profile; discrepancies between it and the document are recorded, not silently resolved. New architectural commitments must become precise and tested contracts before they are described as conformance requirements.

## 14. Architectural decisions and research agenda

The following are proposed priorities, not a committed roadmap. They are ordered by dependency: reliable local authority and state transitions are a useful foundation for stronger coordination and wider deployment.

| ID | Open architectural question | Suggested evidence or decision |
|---|---|---|
| A01 | Identity scope, reuse and transfer | Lifecycle scenarios and resolution contract |
| A02 | State consistency across write paths | Concurrent update and validation tests |
| A03 | Execution authority and isolation | Threat model and bounded-execution tests |
| A04 | Shared behaviour evolution | Dependency/version policy and change-impact tests |
| A05 | Shape contracts and semantic interoperability | Independent client experiments and migration fixtures |
| A06 | Activation and failure recovery | Duplicate, restart and external-effect experiments |
| A07 | Entity and operational portability | Restore with dependencies and verify resumed operations |
| A08 | Distributed placement and federation | Explicit consistency and trust requirements before protocol selection |
| A09 | AI initiative | Demonstrate useful entity creation with defined authority and review |
| A10 | Conformance governance | Publish exact versioned suite, configuration and reproducible reconstruction evidence |

The architectural tensions are not necessarily defects to eliminate. Flexibility and enforceable agreements, independence and shared semantics, active capability and safe execution, local simplicity and distributed resilience are competing considerations. Choices should be made in relation to a concrete use case and its required guarantees.

## 15. Publication and maintenance

The proposed document hierarchy deliberately separates the system-level architecture from component-level contracts. A repository could use `architecture/ARCHITECTURE.md` for this document and `components/morpheus/ARCHITECTURE.md` for the existing Morpheus document; the actual repository layout remains a publication decision.

| Document | Function |
|---|---|
| POSITIONING | Purpose and scope |
| PRINCIPLES | Foundational commitments P01–P10 |
| GLOSSARY | Controlled vocabulary |
| MANIFESTO | Accessible public narrative |
| entity-space architecture | Logical responsibilities, interactions and open decisions |
| Component architecture and design | Concrete functional realization |
| Versioned component specification and tests | Observable implementation contract and evidence |
| WEBSITE-BRIEF and DESIGN-SYSTEM | Publication experience and visual language |

Source basis: the four foundational drafts, the supplied Morpheus ARCHITECTURE.md, and Morpheus SPEC-5 (especially §§2–8, 11 and 13), supplemented by the established component roles and reported experiments in the project conversation. The logical decomposition, proposed execution flow and open-decision register are architectural synthesis. Diagrams are explanatory Mermaid definitions, not execution traces; their rendering has not been independently tested. No existing document or contract is modified.

When a principle or architecture changes, review its consequences for component design and specifications. When a component changes, assess whether this is an implementation choice or a change to the model. Maintain these distinctions so the public architecture neither overstates current capabilities nor becomes frozen by incidental choices in the first implementation.

---

**Summary.** Persistent entity computing places persistent entities at the centre of a governed computational environment. Participants can come and go; representations and implementations can change; entities can retain meaningful continuity. Behaviour adds the possibility of action, not an obligation to act. The architectural task is to make this continuity useful, intelligible, interoperable and safe under explicitly defined conditions.
