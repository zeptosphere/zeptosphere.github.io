---
title: Things that endure
description: Why digital identity matters when applications and information change.
status: draft
---

# Things that endure

*What remains the same when everything around it changes?*

Imagine writing a note about a walk you would like to take. At first it contains little more than the name of a place. Later you add a map reference, a possible date and a few observations about the route. Eventually the note becomes part of a collection of plans for the summer.

Throughout these changes you think of it as the same note. Its contents have changed, but its identity has not. This distinction is familiar in ordinary life, yet it is worth making explicit in the design of digital systems.

## Identity is not content

Two notes can contain exactly the same sentence and still be two different notes. Conversely, you can rewrite a note almost entirely and still regard it as the original. Neither the text nor the name alone determines which note you mean.

We call the independently identifiable digital construct an *entity*. An entity's information at a particular moment is its state. Its identity provides a point of reference through changes to that state.

An application might represent the note as a page, a list entry or a card on a map. The supporting infrastructure might represent it as a JSON object. These representations serve different purposes, but they need not establish separate identities for the note itself.

## A lifetime of its own

Now suppose you close the application that created the note. Later a different application retrieves it and displays it alongside nearby places. An assistant adds a suggested itinerary, with your permission. The original application need not be running for this to happen.

This is the kind of independence that We explore. The entity exists in an environment that sustains it beyond the lifetime of a particular participant. Applications and agents can come and go; the entity remains available subject to the environment's policies and capabilities.

![Three snapshots of the same note, gaining a date and a relationship to a route while retaining identity N.](../assets/illustrations/continuity.svg)

*One identity, changing state and relationships. The snapshots are illustrative, not a claim that every prior state is retained.*

Existing systems can already share records and identifiers across applications. Persistent entity computing makes this continuity an organizing principle rather than claiming to have invented it. The question is what becomes possible when independently identifiable entities are the starting point of the architecture.

## What continuity does not mean

Persistence is not permanence. You may decide to delete the note. Its storage may fail. Its existence depends on infrastructure, recovery arrangements and retention policies. Nor does identity establish whether its contents are true or whether someone is authorized to see them.

There are also meaningful limits to change. If you split your note into two unrelated plans, should both inherit its identity? Probably not. If a note refers to a particular physical place, changing the referent may be more significant than correcting its spelling. Rules about copying, merging and replacement need to be explicit when others depend on those identities.

The model does not answer every such question in advance. It gives us a vocabulary with which to ask them.

## A different relationship with applications

If a useful digital thing has an identity and lifetime of its own, we can start thinking about the applications we might build around it. A notebook, a map and a planning assistant might become complementary ways of engaging with the same entity, rather than three independent places where its information must be maintained.

That does not remove the need for software. It changes what software is responsible for.

So far, our note has been entirely passive. Its persistence is enough to make it useful. But what if an entity could also retain a capability to do something?

**Next:** [When information can do something](/start/behaviour/)

**Go deeper:** [Principles P01–P03](/architecture/principles/) · [Glossary](/architecture/glossary/)
