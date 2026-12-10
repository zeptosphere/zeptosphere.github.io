# Questions worth investigating

This work is an exploration, not a finished answer. The architecture identifies ten areas where further evidence is needed. The first three case studies suggest practical ways to begin.

| ID | Question | Proposed investigation |
|---|---|---|
| A01 | What constitutes continuity of identity? | Copy, delete, rename, restore and resolve entities; distinguish copies from originals. |
| A02 | How do participants safely modify shared state? | Competing edits, preservation of unknown fields and validation across write paths. |
| A03 | Whose authority governs behaviour? | Threat model, denied operations and bounded execution tests. |
| A04 | How can shared behaviour evolve? | Version dependencies and test impact of changing referenced capabilities. |
| A05 | When should structure become a contract? | Introduce fields through use, then establish a schema and test independent clients. |
| A06 | What happens when activation fails? | Controlled provider errors, repeat activation and restart experiments. |
| A07 | What must travel with an entity? | Restore data, behaviour and authorized dependencies into a clean environment. |
| A08 | How can spaces extend beyond one server? | Define identity resolution, consistency and trust before choosing protocols. |
| A09 | Can AI create useful entities on its own initiative? | Give an agent a bounded task and evaluate the entities it chooses to construct. |
| A10 | How can compatibility remain verifiable? | Pin reconstruction evidence and run independent builds under a common profile. |

## An initial research sequence

Begin with the cross-client note experiment (A01, A02, A05), then the controlled collector (A06, A07). Once authority and execution boundaries are defined, investigate an agent that chooses to create a persistent collector as part of solving a task (A03, A09). In parallel, assemble the reconstruction evidence (A10). Shared behaviour evolution and distribution should follow concrete requirements rather than speculative scaling goals.

Each investigation should publish the question, fixture, procedure, acceptance criteria, observed outcomes, limitations and unresolved questions. A negative result is useful evidence. Do not present an experiment plan as a completed result.

See the [architecture](/architecture/) for the full context and [Participate](/participate/) for future contribution pathways.
