# Build

## From principles to working technology

We explore computing environments organized around persistent entities. Building such an environment does not require adopting a particular language, framework or storage engine. It does require making the responsibilities of the environment explicit: identity, persistence, interaction, optional behaviour and the authority under which operations take place.

Our existing experimental entity server, Morpheus, provides a concrete starting point. Its architecture, functional design and numbered reconstruction specification describe one realization of these ideas, not a universal specification for every possible persistent entity environment.

## Choose your starting point

| If you want to… | Begin with… |
|---|---|
| Understand the computational model | [entity-space architecture](/architecture/) |
| Develop an application or agent that participates in the existing space | [Morpheus overview](/build/morpheus/) and its HTTP contract |
| Understand the server's responsibilities | [Component architecture](/build/morpheus/architecture/) |
| Understand operation sequences and dependencies | [Functional design](/build/morpheus/design/) |
| Reconstruct the server independently | [SPEC-5](/build/morpheus/spec/5/) and [conformance guidance](/build/morpheus/conformance/) |
| Explore an architectural problem rather than reproduce existing behaviour | [Research agenda](/explore/research/) |

## Build a participant

A participant can be a conventional program, a human-facing application or an AI agent. It need not become part of the server. Begin with a narrow use case: create an entity with a stable identifier, retrieve its current state, change that state through an authorized operation, and verify that another participant can resolve the same identity. Use the actual component contract for request formats, validation and access rules rather than assuming ordinary CRUD conventions.

A useful first exercise is a second interface to a note. The objective is not to build a better notebook but to establish that two interfaces can work with the same entity without copying its authoritative state into separate application databases. The [notes case study](/explore/notes/) describes the proposed experiment and its evidence requirements.

## Build an implementation

A server implementation must make the chosen behavioural contract explicit. For Morpheus, the numbered specification defines observable outcomes, while the declared conformance suite judges a bounded compatibility profile. The architecture and design are explanatory companions. They do not prescribe internal classes, algorithms or threads.

A different implementation may choose a different internal structure. Record the version and profile it targets, its dependencies, the tests actually performed and any deviations. Do not equate compatible HTTP responses with full portability, security assurance or production readiness.

## Work in an isolated environment

The existing implementation is experimental. Use disposable data, scoped test credentials, restricted network access and controlled external service fixtures. Do not run untrusted hooks or expose an experimental server to public traffic merely to try the technology. Review the documented defect exclusions and unresolved security questions before any deployment.

The initiative does not yet define a general PEC certification programme. A Morpheus compatibility result applies only to the named contract and declared tested profile.

[Read the Morpheus overview](/build/morpheus/) · [Understand conformance](/build/morpheus/conformance/)
