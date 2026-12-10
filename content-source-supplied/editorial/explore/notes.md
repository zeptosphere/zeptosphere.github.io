# A note that does not belong to a notes app

*What if a note could remain the same note even when we change the way we work with it?*

**Evidence status:** working application reported by the project owner; client/server mechanisms inspected in the December 2026 source archive. Cross-client continuity experiment proposed, not executed for this article.

## An ordinary beginning

Imagine writing down an idea for a small garden project. It might begin with a sentence, acquire a photograph, become a list of things to buy, and eventually be related to a plan for next spring. The idea is familiar. What matters here is not the sophistication of the application but the continuity of the thing we are working on.

A conventional notes application can already offer synchronization, export and an API. This approach asks a slightly different architectural question: can the note exist as a first-class entity in a shared environment, with the application merely one of its participants?

## What we built

In the experimental Sodea environment, a browser-based Notes client interacts with Morpheus, an entity server. Notes are represented as objects of type `Note`, with an identifier, title, body and other fields. The client lists notes by type, selects one by its identifier and sends edits to the server. It does not need a dedicated notes database of its own.

The inspected client source uses `GET /objects?type=Note` and reads the returned `@graph` collection. Updates use a `PUT` addressed to the note's identifier. Because that operation replaces the stored object, the client sends the whole object, including existing fields that it knows about. The client also provides Markdown presentation. These are implementation choices, not requirements of every PEC application.

```mermaid
flowchart TD
  A[Notes client] --> S[Entity space]
  S --> N[Note entity: persistent identity and state]
  B[Second authorized client] -. proposed interaction .-> S
```

*Solid connections describe the inspected client/server arrangement; the second client is an experimental proposal.*

## What independence actually means

The note's identity is not its title. Two notes can have identical text without being the same entity. Editing a note can preserve the identifier even when its contents change substantially.

The server persists the object independently of the browser session. This is a useful starting point, but it does not by itself establish interoperability: another participant must understand the relevant fields, possess appropriate authority and preserve information that it does not own. A shared JSON format alone does not establish shared meaning.

There is a practical tension here. An application can be replaceable while still depending on a particular contract. For example, a second editor might understand `title` and `body`, but not a field introduced by a project-planning client. A whole-object replacement can accidentally discard data or overwrite concurrent changes. Independent participation therefore requires explicit rules for modification, not just a common storage location.

## A small experiment with a strong criterion

Create a synthetic note in the Notes client. Record its identifier and state. Close the client, then use an independently written authorized participant to read and update it. Reopen the original client and verify that it displays the updated information under the original identity. Add a field unknown to the original client and check whether it survives a subsequent edit. Finally, repeat after a controlled server restart.

A useful negative control is to create another note with the same title and body. Its identifier must distinguish it from the original. A second negative control attempts a prohibited update under an unauthorized credential; record the actual outcome rather than assuming the current prototype enforces every desired policy.

Success means preserving identity and agreed state across the sequence, not merely displaying similar text. Record the requests, responses, versions and relevant persistence settings. Test concurrent updates separately; the reference implementation does not guarantee multi-writer consistency.

## Why this matters

The note is intentionally modest. If the experiment succeeds, it provides a concrete example of applications being replaceable participants for a defined information contract. It does not demonstrate arbitrary application interchangeability, universal semantic interoperability or unrestricted access.

The interesting extension is a project or research environment where multiple tools contribute different capabilities to the same collection of entities. Instead of moving information whenever we change applications, we can investigate which interactions should take place around the information itself.

Read next: [An entity that keeps looking](/explore/collector/). Related principles: [P01–P03, P05, P06 and P08](/architecture/principles/).
