# Specifications and conformance

## What does it mean to reconstruct a server?

A reconstruction is an independent realization of a declared observable contract. The aim is not to reproduce the source code, but to reproduce the specified outcomes for the declared test domain. A successful reconstruction is evidence that a contract communicates enough information for those tested outcomes; it is not proof of completeness or universal equivalence.

For Morpheus, [SPEC-5](/build/morpheus/spec/5/) defines the server-only reconstruction contract. It distinguishes normative outcomes, incidental implementation choices and excluded defects. Its companion uncertainty register records questions that remain unresolved.

## How to interpret the contract

The declared conformance suite arbitrates the judged compatibility profile. When the specification and suite disagree, record the discrepancy and follow the suite for that profile, except where an assertion would require an excluded security defect: escalate that conflict rather than implement it silently. Where neither specifies an outcome, register the question. An implementation should not silently convert an assumption into a requirement.

The architecture and functional design explain the component; they do not override the contract. Examples are not recorded exchanges unless they actually capture request and response data, fixture and configuration. Stronger security or consistency is permitted for the documented defect exclusions; preserve the valid authorized outcomes and document deviations.

## A reconstruction procedure

1. Pin the specification revision, uncertainty register, test suite and fixtures. Identify the exact profile and judging command before making a reproducibility claim.
2. Give the implementer the contract and independently authored tests, without the reference server source if testing independent reconstruction.
3. Run reference and candidate against equivalent clean configuration. Separate deterministic HTTP checks from background scheduling, external providers and other optional profiles.
4. Compare status codes, response structures, persistent state and externally observable effects across operation sequences. Normalize nondeterminism only according to the declared profile.
5. Record each difference as a contract violation, incidental variation, permitted defect remediation or ambiguity. Record profile conflicts separately. Retain the logs and implementation revision.
6. Report the result with scope and limitations; do not infer untested guarantees.

This procedure reflects the non-normative acceptance guidance in SPEC-5, Appendix A. The specification's §13 is the source for profile and evidence requirements.

## Available evidence and outstanding gates

| Item | Status |
|---|---|
| SPEC-5 | Candidate revision, supplied; publication review required |
| SPEC-5 uncertainty register | Supplied; publication review required |
| Deterministic profile | Proposed in §13, not the verified profile of the reported run |
| Exact executable judging suite and revision | Not established for the reported run |
| Launcher, target URL and judging command | Not established; do not invent them |
| Full captured request/response exchanges | Outstanding under §13.2 |
| Independent reconstruction | Fourth build reported as 57 of 58 assertions passed; exact correspondence to SPEC-5 not established |
| Complete reproduction bundle | Not yet available |

The reported result is a count of passed assertions, not a percentage of software correctness or coverage. Earlier reports identified header case handling, collection response shape and invalid Python acceptance as reconstruction issues; the final failing assertion cannot be inferred from those reports.

## A future reproducibility bundle

A complete bundle should include the exact contract and uncertainty register, a manifest with hashes, pinned suite and fixtures, clean test configuration, invocation instructions, candidate and reference version identifiers, full results and the discrepancy record. Sensitive information in captured traffic should be consistently redacted with substitutions declared. No complete bundle or compatibility certification is advertised here.

[Read the reconstruction narrative](/explore/reconstruction/) · [Return to Morpheus](/build/morpheus/)
