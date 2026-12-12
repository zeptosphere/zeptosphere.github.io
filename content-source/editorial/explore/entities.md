# Active Persistent Entities


We use the word entity to describe something that has a recognisable existence of its own. It might be a person, a shipment, a machine, a contract, a measurement or something that exists entirely within the digital world.

![An entity at the centre, with identity, state, relationships, behaviour and history arranged around it.](/images/explore-02-entities.png)

We already represent such things in software, of course. But their digital existence is usually defined by the systems that manage them. A customer exists as a record in a database, a machine as an entry in an asset management system, and a commercial commitment as information distributed across several applications.

What would change if we gave these digital representations an existence independent of those systems?

## An identity of its own

A Persistent Entity has an enduring identity through which it can be referenced, discovered and interacted with. Its information may change, its relationships may evolve and its hosting arrangements may be replaced, but it remains recognisable as the same entity.

Persistence means more than storing information. It means preserving the continuity of something through change. Its history, provenance and relationships contribute to that continuity.

An entity does not necessarily represent something physical. An observation, a project, a business agreement or a mathematical proposition may have an equally meaningful digital existence.

## From persistence to activity

The concept becomes more interesting when an entity acquires the ability to act.

Consider a temperature measurement associated with a piece of equipment. A conventional system might record successive measurements and leave their interpretation to a monitoring application. An active entity could maintain the measurements, evaluate their significance against authorised conditions and initiate an action when necessary.

The behaviour might be very simple: a calculation, a validation or a notification. It could also involve other entities, external services or an intelligent agent.

An Active Persistent Entity does not need artificial intelligence to be active. Deterministic behaviour may often be preferable, particularly where accountability and predictable outcomes matter.

## An entity and its capabilities

Conceptually, an Active Persistent Entity brings together its identity, information, history, relationships, governance and behaviour. These are associated with the entity rather than being defined exclusively by an external application.

The entity's capabilities are exercised within an explicit authority framework. Its ability to act does not imply unrestricted autonomy.

We use the term entity for this conceptual unit and object for its technical representation within an implementation.

There are familiar ideas here from object-oriented programming, distributed computing, linked data and event-driven architectures. Zeptosphere explores their combination in a setting where entities are long-lived, independently addressable and potentially shared by multiple organisations.

The distinction lies less in the individual capabilities than in the role we envisage these entities playing within a wider digital ecosystem.
