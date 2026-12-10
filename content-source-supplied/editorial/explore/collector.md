# An entity that keeps looking

*Can useful computational activity continue after the application that initiated it is closed?*

**Evidence status:** event-search and news applications reported by the project owner; scheduling and hook mechanisms inspected. No sanitized collector object or execution trace was available for this article. The sequence below is illustrative.

## From a question to an ongoing process

Suppose we want to discover public lectures, exhibitions and concerts in a region. A search application can answer a question now. An assistant can investigate it in more detail. But the question itself may remain relevant for weeks.

Instead of treating every search as a separate task, imagine creating a persistent entity that carries the subject of interest, the criteria for useful results and a capability for obtaining new observations. The application presents those observations. It need not remain open for the collection process to be activated.

The project owner reports having built an event-search app in which an AI-connected object performs the search, together with news applications. These are the motivation for the experiment described here. The exact deployed collector configuration and results have not been independently inspected.

## The supporting mechanism

Morpheus supports executable hooks, scheduled activation, event subscriptions and interfaces to external information services. Its scheduler scans stored objects for a private schedule and invokes an `onTick` hook when the interval is due. Its execution engine also provides Python hooks with access to storage helpers and configured search and language-model services. The mechanism can therefore support a collector, provided the required behaviour and service configuration are present.

A hook must explicitly persist its changes where the execution contract requires it. Returning a result is not in general equivalent to saving a new entity state. This distinction matters when designing a collector that accumulates durable observations rather than simply producing transient answers.

```mermaid
sequenceDiagram
  participant P as Participant
  participant S as Entity space
  participant T as Activation service
  participant X as Information provider
  P->>S: Define collector and criteria
  Note over P,S: Original participant leaves
  T->>S: Activate associated behaviour
  S->>X: Request observations
  X-->>S: Results or failure
  S->>S: Persist accepted observations
  P->>S: Read results later
```

*Illustrative target sequence; not a captured execution trace.*

## Activity is not autonomy

A collector might run a deterministic search and filter the results. It might use a language model to interpret a description or classify relevance. Neither requires that the collector formulate its own goals.

The persistent entity is a way of associating state and behaviour. The scheduling service activates the behaviour. The external service supplies information. An AI model may be involved, but it is not the foundation of the arrangement.

There are limits to independence. The entity server must be available to execute locally scheduled work. Credentials, service availability, execution budgets and policy also matter. The inspected scheduler keeps last-run times in process memory; it does not establish durable scheduling, missed-run recovery or exactly-once execution. A restart may change when the next activation occurs. Those are research and engineering questions, not established guarantees.

## An experiment worth publishing

Construct a synthetic collector using a deterministic fixture provider with two batches of observations, one repeated observation and one simulated failure. Record the collector identity, its criteria and the activation interval. Close the initiating application while the server remains running. Observe two successful activations and one failure; then reopen a different authorized client and inspect the persisted results.

Define success before the run: the identity remains stable, expected observations are recorded with provenance, repeated observations follow an explicit deduplication rule, and failure is distinguishable from an empty successful result. Restart the server in a separate phase and report actual scheduling and retry behaviour. Do not equate repeated activation with reliable completion.

For an AI-assisted variant, record model and configuration, restrict the scope of external calls, and distinguish retrieved facts from model interpretation. Use synthetic data first. Only move to live external services with explicit cost, privacy and authorization limits.

## What remains after the search

The compelling possibility is not that an application can schedule a task; conventional systems do this routinely. It is that the ongoing question, its observations, relationships and executable capability can remain associated in a shared environment that different participants can subsequently use.

This is one way intelligence might leave behind something more durable than a conversation.

Read next: [Software that can be reconstructed](/explore/reconstruction/). Related principles: [P04, P05, P07–P09](/architecture/principles/).
