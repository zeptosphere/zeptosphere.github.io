# Computing beyond applications

**Computing beyond applications — a manifesto**  
Active Persistent Entity Computing · Draft 0.1 · 9 December 2026

*What if the things we create in the digital world could have an existence of their own?*

## A different starting point

When we want to do something with information, we usually begin by choosing an application. We open a notebook to capture an idea, a project management tool to organize work, a spreadsheet to examine figures, or an AI assistant to investigate a question.

Each gives us a way to work. Each also introduces its own assumptions about what our information looks like, where it belongs and how it can be used.

This arrangement has served us well. But it is not the only possible arrangement.

Imagine starting instead with the things we care about: an idea, a project, an observation, a question, a collection of knowledge. Imagine that each has a digital identity of its own, and that the applications we use are ways of interacting with those things rather than the places that define their existence.

That is the starting point of persistent entity computing.

```mermaid
flowchart TB
    subgraph A[Starting with applications]
        direction LR
        A1[Notes app] --> D1[(Notes)]
        A2[Project app] --> D2[(Tasks)]
        A3[AI assistant] --> D3[(Research)]
    end
    subgraph B[Starting with entities]
        direction TB
        V1[Notes app] --> S[Shared entity environment]
        V2[Project app] --> S
        V3[AI assistant] --> S
        S --> E1[Ideas]
        S --> E2[Tasks]
        S --> E3[Research]
    end
```

*Two illustrative ways to organize a digital environment. Existing applications can already share information; We explore making that independence a foundational design principle.*

## Things that endure

We call these independently identifiable digital things **entities**.

An entity may represent something very simple: a note, a measurement or an appointment. It may also represent a process, a definition, a computational capability or a collection of other entities.

What matters is that its identity is not exhausted by its present content or the application that created it.

A project changes as work progresses. An observation acquires context. An idea develops into an investigation. Yet we can continue to recognize each as the same thing.

In persistent entity computing, this continuity is a design principle. An entity can persist beyond the execution of the program that created it. Other authorized participants can return to it, interpret it, enrich it or relate it to something else.

Persistence does not mean that everything must be kept forever. It means that the lifetime of a digital thing need not be dictated by the lifetime of a particular application or conversation.

> Identity persists. State evolves. Entities can act.

## When information can do something

A note does not need to do anything to be useful. Its existence is enough.

But consider a different kind of entity: a collection of information about events you might like to attend. Alongside its accumulated results, it could carry search criteria and a way to refresh them. A schedule could initiate that operation periodically. An application could show the latest results, while an AI assistant could help refine the criteria.

The original creator need not remain involved in every subsequent update. The capability remains associated with the entity, and the supporting infrastructure provides the means to execute it.

```mermaid
flowchart LR
    C[Person or agent] -->|Creates| E[Event collector entity]
    T[Schedule] -->|Activates| B[Refresh behaviour]
    E --- B
    B -->|Queries| W[Information services]
    W -->|Results| B
    B -->|Updates| E
    A[Application] -->|Reads| E
```

*An illustrative active entity: its information and refresh capability remain associated over time.*

This changes the role of information. Some entities are passive; others can participate in computation. Both belong in the same environment.

Activity is not the same as intelligence. A scheduled operation need not reason, and an entity that responds to an event need not have goals. Where reasoning or planning is useful, AI can be introduced as an additional capability rather than a requirement for every entity.

## Let structure develop with understanding

Suppose we begin a project with a few tasks. Soon we discover that dates are useful. Then dependencies, responsibilities and milestones become important. Eventually, several people or applications need to agree on what a task means.

Ordinarily, we might anticipate these requirements and design a model before building the system. Sometimes that is exactly the right approach. In other situations, we do not yet know enough to design the complete model.

An entity environment can offer another path. Begin with useful entities. Observe how they are used. Introduce shared definitions and constraints when they become necessary. Migrate existing information where appropriate.

```mermaid
flowchart LR
    A[Create useful entities] --> B[Interact and learn]
    B --> C[Recognize patterns]
    C --> D[Agree shared definitions]
    D --> E[Validate and evolve]
    E --> B
```

Structure still matters. Meaning must be agreed where systems collaborate, and reliable interfaces need reliable contracts. The proposition is not that schemas become obsolete, but that structure need not always precede existence.

There is an interesting opportunity here for AI: it can assist in recognizing patterns, suggesting models and carrying out controlled transformations as our understanding develops. Whether this works reliably across complex domains is a question for investigation, not an assumption.

## A place for artificial intelligence

AI introduces a new kind of participant into the digital world. It can interpret information, generate software, perform research and propose actions. But much of its useful work can remain tied to a conversation, a particular tool or an application-specific memory.

What if an assistant could leave behind something more durable than an answer?

It could create a collection of research entities, establish relationships between findings, record unresolved questions, or configure a bounded computational process to gather further observations. Other assistants and applications could later work with those same entities, subject to the appropriate authority.

The result would not necessarily be a more intelligent assistant. It would be a more durable environment in which intelligence can participate.

Persistent entity computing does not depend on AI. A person, a conventional program and an AI agent can all be participants. The infrastructure must remain meaningful even when no language model is involved.

The important question is not simply how much AI can do during a session. It is what useful, intelligible and governed digital environment its work can leave behind.

## Independence requires responsibility

A common environment does not mean that every entity is public or that every participant can do whatever it chooses.

The ability to discover information is different from the authority to change it. The ability to invoke behaviour is different from the authority to define that behaviour. An automatically activated operation also needs an appropriate execution context and limits.

These distinctions become more important when entities can affect other entities or interact with external systems. Persistence without governance can preserve mistakes as readily as useful work; executable behaviour without appropriate controls can amplify them.

This architectural approach therefore treats governance as an architectural concern, not as something to add after the interesting experiments are finished. The precise mechanisms and their guarantees must be established through specifications and tests. Existing prototypes do not yet resolve every question of isolation, authority or coordination.

## Software itself can be replaceable

The same idea of continuity has another application: to the technology that sustains the entities.

If a server is defined only by its source code, replacing that implementation can be difficult. A sufficiently precise specification and an executable conformance suite offer a different basis for continuity.

In the experimental work preceding Zeptosphere, we repeatedly asked independent AI systems to reconstruct an entity server from its specification. Differences exposed missing requirements and ambiguous wording. The specification improved as the experiments progressed. A subsequent implementation generated from the revised specification was reported to work correctly.

This is evidence that independent reconstruction can be a useful engineering technique. It is not proof that every possible behaviour has been specified or tested.

```mermaid
flowchart LR
    S[Specification] --> I[Independent implementation]
    I --> T[Conformance tests]
    T -->|Expose omissions| S
    T -->|Establish tested compatibility| C[Compatible implementation]
```

For this research programme, this suggests a broader engineering philosophy. Architecture should express our intentions. Design should make the system understandable. Specifications should define its observable behaviour. Tests should establish whether that behaviour is realized. Code provides a working realization of those commitments.

The intellectual work of designing a system remains valuable even as the cost of producing its software changes.

## An exploration, not a finished answer

Persistent objects, shared information spaces, linked data, databases, actor systems and executable components have long histories. This research is not a claim that these ideas have suddenly been invented. It is an exploration of their combination and significance in a context where both software and computational participants can change rapidly.

Working prototypes have already explored persistent objects, independent client applications, attached behaviour and automated information gathering. The larger questions remain open.

How much structure can emerge through interaction? How can independently created entities acquire shared meaning? How should their authority be governed? How can continuity be maintained when an environment spans several servers? What kinds of systems become practical when applications can be generated around existing entities rather than requiring their information to be created again?

These are questions to investigate through experiments, not promises to put on a product roadmap.

## An invitation

This is an initiative for people interested in a different relationship between information, software and intelligence.

You need not be a programmer to contribute. You may have a domain in which information is difficult to share or maintain. You may be interested in designing applications, modelling entities, investigating computational systems, improving specifications, or challenging the assumptions behind the architecture.

We intend to publish the ideas, the architecture, the behavioural contracts, the experiments and the questions that remain unanswered. Independent implementations and critical examination are part of the approach.

Begin with something you care about. Ask what it would mean for that thing to have a persistent digital identity. Ask how it could evolve, who could interact with it, and what capabilities might usefully remain associated with it.

Then imagine the applications that could be built around it.

**Computing beyond applications.**

---

## Further reading

- [Positioning](POSITIONING.md) — the scope and purpose of the initiative.
- [Principles](PRINCIPLES.md) — the foundational architectural commitments.
- [Glossary](GLOSSARY.md) — the precise vocabulary behind this essay.

*Editorial status: proposed public-facing narrative, not a normative specification. The diagrams and event collector are explanatory illustrations, not recorded execution traces. The reconstruction outcome is based on reported project experiments; the precise conformance profile and results should accompany any formal public compatibility claim.*
