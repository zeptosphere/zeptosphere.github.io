---
title: When information can do something
description: How persistent entities can retain executable capabilities without becoming autonomous agents.
status: draft
---

# When information can do something

*What if a useful digital thing could retain not just what it knows, but a way of doing something?*

Consider a collection of local events. You might create it by searching for concerts, exhibitions and lectures, then saving the results. A week later, some of the information is out of date. You repeat the search, compare the results and update your collection.

The collection and the activity that maintains it are closely related. Yet the collection might live in one application, while the search logic lives in another program or in your own habits.

ActivePEC explores the possibility of keeping that relationship explicit: an entity can retain information and also carry or reference a capability for refreshing it.

## A capability that remains available

Imagine a collector entity containing search criteria, accumulated results and an associated refresh operation. An application displays the collection. You change the criteria through another interface. When authorized, the refresh operation queries an external service and updates the entity.

You can close the application and return later. If the supporting environment provides scheduling, it could initiate the refresh without an application being present.

![A schedule initiates an execution operation associated with a collector; the operation queries a service and returns results or failure.](../assets/illustrations/collector.svg)

*Illustrative collector: the trigger, behaviour and execution environment have distinct responsibilities.*

The association is what matters. The refresh operation could be code, a reference to a service or another form of executable definition. It need not be physically stored with the results, and it need not run continuously. The environment must provide the appropriate means to execute it.

## Activity is not intelligence

A clock can trigger a search. A conventional program can remove duplicate entries. Neither needs to reason about goals.

An active entity is one with associated behaviour that can be activated. It might calculate something when asked, respond to a relevant event or execute a scheduled operation. A goal-directed agent, by contrast, can make decisions in pursuit of a goal. AI may be useful for the latter, but is not a prerequisite for the former.

Our collector could use a language model to interpret event descriptions, or it could rely entirely on deterministic rules. Its architectural role does not depend on that choice.

And a passive note is still a perfectly valid entity. We do not need to turn all information into active processes.

## A capability needs conditions

A stored refresh definition is not a guarantee of successful execution. An external service may become unavailable, its interface may change or its credentials may expire. The operation may fail halfway through an update.

There are also questions of authority. Who may change the criteria? Who may initiate the operation? What resources may it consume? May it overwrite existing observations or create new entities? The answers depend on the execution contract and the policies of the environment.

These questions are especially important when no person is present at the moment of activation. A scheduled action is not permission to do anything that the code happens to request.

## From a collection to a computational environment

The Sodea experiments that preceded ActivePEC include object-backed information collection and associated executable behaviour. The collector described here is an illustrative design, rather than a recorded trace of those experiments. It helps expose the architectural responsibilities that make this model useful and the guarantees still to be investigated.

If many entities can retain meaningful capabilities, a shared environment becomes more than a place to keep records. Participants can use, combine and extend those capabilities as appropriate. That possibility raises a new question: must we design all the structure of that environment before we begin using it?

**Next:** [Structure through use](/start/structure/)

**Go deeper:** [Principles P04, P07 and P08](/architecture/principles/) · [Architecture, behaviour and coordination](/architecture/)
