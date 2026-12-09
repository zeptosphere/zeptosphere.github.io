/**
 * The architecture atlas: what the environment has to do, and what depends on what.
 *
 * Each entry is a responsibility, not a component. The text is taken from the architecture
 * document's own sections; the "open" line is the question that section leaves open. Nothing here
 * is a new claim — the atlas is a way of navigating that document, and every entry links back to
 * the section it came from.
 */
export const NODES = [
  {
    id: 'participants',
    name: 'Participants',
    sub: 'Human / AI / program',
    principles: 'P05 · P09',
    anchor: '/architecture/#4-entity-space-and-participation',
    purpose: 'Applications, conventional programs and AI agents participate through the interaction interface. No participant defines the lifetime of shared entities.',
    baseline: 'Fountain, Hermes, Mixer and domain applications illustrate these roles.',
    open: 'Semantic knowledge and authority are necessary for meaningful reuse.',
    x: 40, y: 25, w: 520, h: 62,
  },
  {
    id: 'interface',
    name: 'Interaction interface',
    sub: 'Resolve / read / create / invoke',
    principles: 'P05 · P08',
    anchor: '/architecture/#2-architectural-overview',
    purpose: 'A common interaction surface supports resolution, representation, lifecycle, invocation, coordination, validation and interchange.',
    baseline: 'Morpheus HTTP routes and helpers implement many operations.',
    open: 'No new endpoint or universal interface contract is defined by this architecture.',
    x: 40, y: 111, w: 520, h: 55,
  },
  {
    id: 'identity',
    name: 'Persistent entities',
    sub: 'Identity / state / relationships',
    principles: 'P01 · P02 · P03',
    anchor: '/architecture/#3-the-entity-model',
    purpose: 'Identity provides continuity across changes in representation, state, relationships and optional behaviour.',
    baseline: 'Object identifiers and flexible JSON representations form the baseline.',
    open: 'Identity scope, reuse and transfer remain open (A01).',
    x: 40, y: 195, w: 520, h: 92,
  },
  {
    id: 'resolution',
    name: 'Resolution',
    sub: 'Find and connect',
    principles: 'P01 · P05 · P06',
    anchor: '/architecture/#4-entity-space-and-participation',
    purpose: 'Recognise an entity and locate its representation; discover and connect relevant entities.',
    baseline: 'Object resolution and collection operations exist.',
    open: 'Semantic discovery and cross-space resolution are not implied by collection access.',
    x: 40, y: 320, w: 165, h: 73,
  },
  {
    id: 'execution',
    name: 'Execution',
    sub: 'Exercise capabilities',
    principles: 'P04 · P07',
    anchor: '/architecture/#5-behaviour-and-execution',
    purpose: 'Resolve associated behaviour and execute within an authorized context, returning a result or failure.',
    baseline: 'Python and JavaScript hooks and references are supported.',
    open: 'Hardened isolation and complete execution-principal models are not baseline guarantees (A03).',
    x: 217, y: 320, w: 165, h: 73,
  },
  {
    id: 'coordination',
    name: 'Coordination',
    sub: 'Events / schedules',
    principles: 'P04 · P07',
    anchor: '/architecture/#6-time-coordination-and-continuity',
    purpose: 'Initiate computation through explicit requests, events, schedules or pending work.',
    baseline: 'Events, schedules and work are present in the baseline.',
    open: 'Delivery, duplication, side effects and recovery semantics require definition (A06).',
    x: 395, y: 320, w: 165, h: 73,
  },
  {
    id: 'lifecycle',
    name: 'Lifecycle',
    sub: 'Persist / retire',
    principles: 'P02 · P03',
    anchor: '/architecture/#3-the-entity-model',
    purpose: 'Sustain existence beyond client participation and manage deliberate change or removal.',
    baseline: 'Persistent object records and backup tooling exist.',
    open: 'Deletion, identity reuse and continuity need explicit lifecycle contracts.',
    x: 40, y: 407, w: 165, h: 73,
  },
  {
    id: 'governance',
    name: 'Governance',
    sub: 'Authority / trust',
    principles: 'P08',
    anchor: '/architecture/#8-governance-and-trust-boundaries',
    purpose: 'Determine permitted participation, state change and execution; distinguish caller, entity and execution authority.',
    baseline: 'Credentials and ACL mechanisms exist with documented gaps.',
    open: 'The baseline is a controlled deployment, not a hardened untrusted multi-tenant environment.',
    x: 217, y: 407, w: 165, h: 73,
  },
  {
    id: 'evolution',
    name: 'Evolution',
    sub: 'Shape / compatibility',
    principles: 'P03 · P06 · P10',
    anchor: '/architecture/#7-structure-meaning-and-evolution',
    purpose: 'Manage changing shapes and behaviour contracts; distinguish discovered patterns from enforceable agreements.',
    baseline: 'Optional type schemas and migrations exist, with uneven write-path enforcement.',
    open: 'Semantic agreements and shared behaviour evolution remain research questions (A04–A05).',
    x: 395, y: 407, w: 165, h: 73,
  },
  {
    id: 'recovery',
    name: 'Recovery & interchange',
    sub: 'Storage / dependencies',
    principles: 'P01–P04 · P10',
    anchor: '/architecture/#9-persistence-recovery-and-portability',
    purpose: 'Preserve identity, state, relationships, behaviour and relevant dependencies and policies across infrastructure changes.',
    baseline: 'Object backup bundles support export/import and verification.',
    open: 'Media, credentials, external schemas and scheduling progress need separate treatment; full operational recovery is open (A07).',
    x: 40, y: 518, w: 250, h: 66,
  },
  {
    id: 'external',
    name: 'External services',
    sub: 'Information / operations',
    principles: 'P04 · P08',
    anchor: '/architecture/#5-behaviour-and-execution',
    purpose: 'Execution may use external dependencies subject to explicit authority and constraints.',
    baseline: 'Hooks expose state and service helpers.',
    open: 'External-service restrictions, dependency pinning and side-effect handling remain open.',
    x: 310, y: 518, w: 250, h: 66,
  },
];

export const LINKS = [
  ['participants', 'interface'],
  ['interface', 'identity'],
  ['identity', 'resolution'],
  ['identity', 'execution'],
  ['identity', 'coordination'],
  ['identity', 'lifecycle'],
  ['execution', 'governance'],
  ['coordination', 'execution'],
  ['governance', 'interface'],
  ['governance', 'external'],
  ['identity', 'evolution'],
  ['lifecycle', 'recovery'],
  ['execution', 'external'],
];

/** Three deployment arrangements. Only the first is built; the other two are proposals and say so. */
export const MODES = {
  single: {
    label: 'Baseline',
    title: 'Single-server space',
    body: 'One entity server sustains the logical environment and its local persistent state. This is the current experimental arrangement.',
  },
  distributed: {
    label: 'Proposed',
    title: 'One logical space, multiple servers',
    body: 'Multiple servers could sustain a common logical environment. Placement, write conflicts, execution ownership, event routing and recovery requirements remain open; no replication algorithm has been selected.',
  },
  federated: {
    label: 'Proposed',
    title: 'Distinct spaces, negotiated interaction',
    body: 'Separately governed spaces could interact through negotiated interfaces. Distribution and federation are different architectural choices; no federation protocol has been selected.',
  },
};

export const byId = (id) => NODES.find((node) => node.id === id);
export const related = (id) => {
  const set = new Set();
  for (const [a, b] of LINKS) {
    if (a === id) set.add(b);
    if (b === id) set.add(a);
  }
  return [...set];
};
