# Software that can be reconstructed

*Can a technical specification become a sufficiently precise description of a software component that another implementation can reproduce its required behaviour?*

**Evidence status:** dated reconstruction feedback recorded in Morpheus SPEC-5 and companion engineering reviews. The fourth build's score is reported, not independently reproduced here. SPEC-5 is itself an untested candidate according to its status header; later reports of working code do not establish which exact revision and suite were used.

## A second kind of independence

The first two case studies concern the independence of entities from their applications. The reconstruction experiment asks whether an implementation can itself become replaceable without losing a defined technical contract.

Morpheus was developed as the experimental entity server. Rather than treating its source as the sole authoritative description of the technology, we explored how to describe its observable behaviour precisely enough for an AI-assisted builder to produce another implementation.

The goal is not to recreate identical source code. It is to preserve behaviour that clients or other specified participants are entitled to rely on.

## What the experiment taught us

The specification evolved through several revisions. Early descriptions were not sufficiently precise about the actual server. A source-derived revision improved factual coverage. Engineering review then identified another difficulty: descriptions of the implementation mixed obligations, incidental choices and defects.

For instance, an early specification said that renaming a slug preserved its old value as an alias. The December 8 review records that the server does not automatically do this: after a rename the old slug returned 404 in the reported check. An implementer following the early prose could produce reasonable software that was nonetheless incompatible with the existing client contract.

A different example is the collection response. The expected format wraps records in an `@graph` property, rather than returning a bare array. Both are legitimate API designs, but they are not interchangeable for a client expecting one particular shape.

The dated feedback in SPEC-5 also records a candidate treating HTTP header names as case-sensitive and a candidate accepting a Python hook containing a top-level `return`. A parser accepting a syntax tree is not sufficient evidence that the submitted module can execute. These were concrete lessons about validation, observable outcomes and test design.

## The contract, not the accident

Three categories became central to the specification process:

| Category | Meaning |
|---|---|
| Contract | Observable behaviour that a compatible implementation must preserve. |
| Incidental | A choice of the reference implementation that can differ. |
| Defect | An undesirable behaviour that must not be required as a compatibility condition. |

For example, the language of the server implementation is normally incidental. The shape of a defined response can be contractual. An unsafe execution boundary must not be required simply because the original code exhibits it.

```mermaid
flowchart TD
  R[Reference implementation] --> C[Observable contract]
  R --> E[Engineering review]
  E --> C
  C --> I[Independent implementation]
  C --> T[Conformance suite]
  I --> T
  T --> D[Record differences and refine]
  D --> C
```

*The reconstruction cycle: evidence informs the contract; the candidate is judged against a declared profile.*

## The reported result

The December 8 reconstruction findings preserved in SPEC-5 report that the fourth build passed **57 of 58 assertions**. The same record mentions two builder defects without identifying their precise mapping to assertions. It would therefore be incorrect to name the last failing test or infer the final compatibility result from earlier runs.

This is promising evidence within the tested domain. It is not a proof of complete equivalence, security, production readiness or compatibility across every configuration. The scope was server-only: bundled client applications were excluded.

SPEC-5 adds an explicit judgment rule, a register of uncertainties and a requirement for complete captured exchanges. Its own header states it has not yet been tested. The record also acknowledges that the full request/response captures and original suite were not supplied in the source archive. The next publication step is to reconcile the later reported successful reconstruction with exact versioned artifacts, rather than silently promoting the candidate to a verified release.

## How to make the experiment reproducible

Publish a pinned baseline, specification, uncertainty register, external fixtures and exact suite and configuration. Give the candidate builder the specification and tests without the reference server source, and record which inputs it receives. Execute the candidate and baseline in clean comparable environments. Compare status codes, response shapes, state and side effects under the declared profile, including failure sequences. Record ambiguities and exclusions instead of requiring insecure legacy behaviour. Preserve the full report, including unsuccessful runs.

A useful extension is a candidate built using a different language or framework. A second extension tests whether actual existing clients can use the replacement without changes. Neither extension has been demonstrated here.

## The broader proposition

If software creation becomes increasingly inexpensive, the durable engineering asset may increasingly be the precise description of intended behaviour, accompanied by the evidence that makes it verifiable. This is a research proposition, not a prediction that code or experienced engineers become unnecessary. Specifications can be incomplete, tests can miss behaviours and operational constraints can remain difficult.

There is a symmetry with the entity model: identity can outlast representation, and a technical contract can outlast a particular implementation. The two forms of independence are distinct, but both deserve careful engineering.

Continue to the [research agenda](/explore/research/) or [Build](/build/). Related principle: [P10](/architecture/principles/).
