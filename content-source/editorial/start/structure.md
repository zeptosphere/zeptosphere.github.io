---
title: Structure through use
description: How information models can evolve through interaction without abandoning shared contracts.
status: draft
---

# Structure through use

*Must we know the complete shape of a system before we can begin to use it?*

Imagine organizing a small project. You begin with a handful of tasks: order the materials, prepare the workspace, assemble a prototype and test it. At this stage, a short description of each task is sufficient.

A few days later you realize that the order of the tasks matters. You add dates and dependencies. Later someone else joins the project, and you introduce responsibilities. As the work progresses, you want a way of distinguishing completed tasks from those that are blocked.

You are gradually discovering the structure of the project through the work itself.

## Begin with something useful

One familiar approach is to design a database schema and application around a planned set of requirements. That is often sensible, particularly where a domain is well understood or where other systems depend on a stable interface.

But early in an exploratory project, the complete requirements may not yet be clear. An entity-centric approach allows us to consider a different order: establish identifiable entities, interact with them and introduce more structure as the need becomes apparent.

A task entity initially needs little domain information. Adding a due date need not make it a different task. Linking it to a predecessor need not require the other entities to be recreated. The environment still has a common representation and interaction contract; what can evolve is the domain-specific shape of the entities.

![A task with a title acquires a due date and then a dependency; a shared task contract is proposed separately.](../assets/illustrations/structure.svg)

*An illustrative modelling progression, not automatic schema inference.*

## Recognizing a pattern is not agreeing on a meaning

Suppose several tasks now possess a property called `status`. A program could recognize that pattern. An AI assistant might suggest a shared vocabulary.

But one person may use “done” to mean assembled, while another uses it to mean tested and approved. A common property name does not settle that difference. Shape is not semantics.

When several participants need to depend on a shared interpretation, it becomes useful to establish a contract. We might define permitted status values, what transitions mean, and whether a due date is mandatory. Existing tasks can then be checked against the contract and deliberately migrated where appropriate.

The emerging pattern informs the design. It does not automatically authorize enforcement or modification of existing information.

## Structure at the appropriate time

The proposition is not that schemas are obsolete. Some constraints must exist from the beginning, including those necessary for identity, authorization and safe interaction. A regulated record or externally exchanged message may need a strict domain schema before its first instance is accepted.

The opportunity is to avoid imposing unnecessary domain constraints before we understand why they are needed, while retaining the ability to establish reliable contracts when other participants come to depend on them.

The experimental entity environment permits domain-specific properties and provides mechanisms for shape contracts and migration. A reliable general process for inferring, negotiating and enforcing emerging schemas remains a research question. The project example is a proposed modelling experiment, not evidence that such a process is solved.

## The role of understanding

As we discover new information about a domain, the entities we work with could evolve alongside our understanding. Applications could be adapted to those entities rather than requiring a separate body of information to be created each time we change our view of the domain.

That is an attractive possibility, especially when software can be generated quickly. Yet it also places more weight on explicit meaning, reliable contracts and deliberate changes.

AI could help us notice patterns, propose structures or implement a migration. But its contribution is not to replace the need for understanding. It is to participate in the development of an environment whose useful information can persist.

**Next:** [A place for artificial intelligence](/start/ai/)

**Go deeper:** [Principle P06](/architecture/principles/) · [Architecture, structure and evolution](/architecture/)
