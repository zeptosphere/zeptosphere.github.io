# Morpheus SPEC-4 — companion engineering review (non-normative)

Historical comparison and reference implementation risks retained from SPEC-2. These are observations, not requirements. See SPEC-4 for the compatibility profile.

## 13. Implementation boundary and known divergences

Do not confuse the previous narrative specification with this baseline. The following are experimentally important differences:

| Earlier SPEC-1 assertion | Actual source |
|---|---|
| Whole space one JSON document | One file per object |
| Slug rename automatically preserves old slug | Caller must populate slugAliases |
| Deleted slug returns 410 | No tombstone; 404 |
| @context string only | String, object or array |
| Non-strict schemas advisory | Existing type schema enforced |
| Public prefix bypasses login | Not when password gate enabled |
| Every onEvent object gets event | Matching structured subscription required |
| schedule.every top-level | _private.schedule.interval |
| Migration preview writes nothing | Stores Migration record; selected objects unchanged |
| Protected migration path yields 409 | 400 invalid change |
| Migration changed since preview gives 409 | Per-item conflict in HTTP200 response |
| Media accepts extensions as content type | MIME keys only |
| Media POST returns Media object | Returns metadata subset |
| 26 config fields | 28 including mounts and public_prefixes |
| Hook memory/time ceilings | JS timeout only; no memory cap or Python timeout |
| Backup restores all runtime configuration | Object JSON and manifest only |

Security/correctness review before production use: neither hook language is a true sandbox; credential and network access may be reachable from trusted code; http_get permits private network access; public prefix list lacks separator-boundary protection; Auth0 subject not propagated; ACL coverage incomplete; weak generated session secret; next redirect accepts protocol-relative values; static mounts lack explicit containment; media upload/delete open in passwordless mode; public cache headers for protected media; unbounded direct event recursion; caller max_tokens not capped; mutable plan not fully integrity protected; migration undo loses null-vs-absent distinction; no locking across read/modify/write; JS hook saves bypass invariants; no durable work leases. These are reported as observed implementation properties, not approved requirements. A safe production replacement should explicitly choose remediation and test differences under a separate compatibility profile.


## Revision decisions

The 8 December reconstruction review prompted correction of render error text, explicit empty slug rejection, unspecified ambiguous alias resolution, string-tag substring behaviour marked incidental, media digest-prefix collision handling marked a defect, a unified hook registry, atomic read visibility with a competing-writer caveat, and relocation of the acceptance inventory into a non-normative appendix. Existing ordinary API contracts remain. Security fixes are permitted exclusions, not an assertion that the reference has been fixed. The original reviewer reports live checks; this revision has not run differential tests.

## Second review — SPEC-4 decisions

The second reviewer reports that all earlier corrections held under source and live checks. SPEC-4 uses observable behaviour as the normative criterion, including the hook and backup interoperability surfaces, not just HTTP. Internal construction, thread implementation, schema caching and logging are incidental. The schema-cache acceptance assertion was removed. The reference permits unrestricted CORS and declares uninstrumented metrics; neither defect is required. The X-Actor header is caller asserted and not authenticated; ACL decisions remain contractual but identity spoofing and missing checks are excluded. Truthy non-object PUT bodies cause framework HTML 500 responses; malformed hook maps bypass compile checking and fail on execution. Both may be rejected with 400 in a replacement. Root authentication and absence of read-time validation are now explicit. No independent execution or second implementation was performed in this revision.
