# Four architectural principles


The principles behind Zeptosphere emerged gradually from examining the difficulties of digital cooperation. They are deceptively simple, but together they suggest a different way of organising information and the systems that interact with it.

![Four constructions side by side: nodes surviving along a timeline, a field of values with one entity singled out, an orbit of behaviour around a centre, and authority held above infrastructure.](/images/explore-01-principles.png)

## Continuity

Software has a lifecycle. Applications are developed, maintained, replaced and eventually abandoned. The information they manage, however, may have a considerably longer life.

A building may stand for a century, an aircraft may operate for decades, and a commercial commitment may remain relevant long after the systems used to establish it have disappeared. Why should the continuity of their digital information depend on the longevity of particular software?

Continuity is the proposition that a digital entity should retain its identity and history independently of the applications that create, maintain and use it. Software should be able to come and go without necessarily disturbing the existence of the entity.

## Granularity

Questions of information ownership and governance become remarkably complicated when addressed at the level of entire documents, databases or applications.

As we examine the individual pieces of information within them, however, the picture often becomes clearer. We can distinguish between who made an observation, who is authorised to correct it, who relies upon it and what obligations follow from it. These distinctions may be difficult to express when information is bundled into larger structures.

The principle of granularity suggests that we should explore governance at the level of the individual digital entity, allowing larger structures to inherit or compose governance from their constituent entities where appropriate.

This does not mean that every individual value must become an entity. Finding the appropriate granularity is itself an architectural question.

## Proximity

When information changes, the consequences are often determined elsewhere. Systems receive notifications, retrieve information, evaluate conditions and initiate further transactions. In a cooperative ecosystem, this may happen simultaneously across many independently operated systems.

Some of this activity concerns the information itself rather than the wider business processes of the organisations involved. Could the validation of a change, the evaluation of a condition or the notification of an interested party take place within the context of the entity?

The proximity principle proposes that intelligence and governance should reside logically as close as practical to the information they concern.

The distinction between logical and physical proximity matters. Behaviour may execute elsewhere for reasons of security, performance or confidentiality. What matters is that its relationship with the entity, and the authority under which it executes, remain explicit.

## Independence

The organisation responsible for information is not necessarily the organisation best equipped to host it.

This is particularly evident in ecosystems where participants range from small businesses to multinational corporations and government agencies. Requiring every participant to operate its own infrastructure creates barriers that have little to do with its legitimate authority over information.

Authority, hosting and execution should therefore be separable architectural concerns. A participant should be able to retain authority over an entity while entrusting its technical operation to another party.

Equally, an entity should be able to move between infrastructure providers without unnecessarily disrupting its identity or relationships.

## Putting the principles together

Continuity concerns time, granularity concerns structure, proximity concerns intelligence and independence concerns authority and infrastructure.

Together they provide the conceptual foundations of Zeptosphere. They are not universal laws, nor do we assume that applying them will always result in simpler systems. They are architectural propositions whose value we intend to investigate through practical experimentation.

- **Continuity** — Stable identity through changing software.
- **Granularity** — Governance at the appropriate scale.
- **Proximity** — Intelligence associated with information.
- **Independence** — Authority separated from infrastructure.
