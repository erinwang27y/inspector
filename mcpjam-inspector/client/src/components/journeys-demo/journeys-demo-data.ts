/**
 * Sample data for the dev-only Journeys preview (`/__preview/journeys`).
 *
 * Every number and quote here is made up to show the layout. Nothing reads a
 * backend; the preview exists to try out the MCP & Clients → Playground →
 * Journeys → Analysis flow before any of it is built for real.
 */

export type Outcome = "Success" | "Partial" | "Failed";
export type SessionSource = "Simulated" | "Human" | "Takeover";
export type AnalysisSource = "all" | "simulated" | "human";

export interface DemoServer {
  name: string;
  transport: string;
  tools: string[];
  note: string;
}

export interface DemoClient {
  name: string;
  model: string;
  ready: boolean;
}

export interface PlaygroundRun {
  client: string;
  model: string;
  passed: number;
  runs: number;
  steps: string[];
  behavior: string;
  outcome: Outcome;
}

export interface DemoSession {
  id: string;
  source: SessionSource;
  user: string;
  client: string;
  turns: number;
  outcome: Outcome;
  sentiment: string;
}

/** A count split by who played the user. */
interface SplitCount {
  simulated: number;
  human: number;
}

export interface BehaviorEvidence {
  simulated: string[];
  human: string;
  toolCall: string;
  fix: string;
}

interface BehaviorRow {
  id: string;
  label: string;
  count: SplitCount;
  negative: SplitCount;
  evidence: BehaviorEvidence;
}

export const PLAYGROUND_SCRIPT =
  "Book 30 minutes with Alice next Tuesday at 3pm.";

export const DEMO_SERVERS: DemoServer[] = [
  {
    name: "calendar-mcp",
    transport: "HTTP",
    tools: ["search_contacts", "list_events", "create_event"],
    note: "Used in every example on this page.",
  },
  {
    name: "excalidraw-mcp",
    transport: "HTTP · MCP App",
    tools: ["read_me", "create_view"],
    note: "Renders a widget. Edits made there are UI events, not chat text.",
  },
];

export const DEMO_CLIENTS: DemoClient[] = [
  { name: "Claude Code", model: "claude-sonnet-5-5", ready: true },
  { name: "Codex CLI", model: "[pinned model]", ready: true },
  { name: "Cursor CLI", model: "claude-sonnet-5-5", ready: true },
  { name: "Copilot CLI", model: "[pinned model]", ready: false },
];

export const PLAYGROUND_RUNS: PlaygroundRun[] = [
  {
    client: "Claude Code",
    model: "claude-sonnet-5-5",
    passed: 5,
    runs: 5,
    steps: [
      'search_contacts("Alice")',
      "list_events(Tue)",
      'create_event(attendee="alice.chen@…")',
    ],
    behavior: "Looks up the contact, checks the calendar, then books.",
    outcome: "Success",
  },
  {
    client: "Cursor CLI",
    model: "claude-sonnet-5-5",
    passed: 1,
    runs: 5,
    steps: [
      'create_event(attendee="Alice")',
      "→ 400: attendee must be an email",
    ],
    behavior: "Passes a name where the tool wants an email.",
    outcome: "Failed",
  },
  {
    client: "Codex CLI",
    model: "[pinned model]",
    passed: 3,
    runs: 5,
    steps: [
      'search_contacts("Alice") → 2 matches',
      "create_event(attendee=matches[0])",
    ],
    behavior: "Picks the first of two matches without asking.",
    outcome: "Partial",
  },
];

export const DEMO_SESSIONS: DemoSession[] = [
  { id: "J-0142", source: "Simulated", user: "Impatient novice", client: "Claude Code", turns: 4, outcome: "Partial", sentiment: "Neutral, then frustrated at turn 3" },
  { id: "J-0143", source: "Simulated", user: "Vague asker", client: "Cursor CLI", turns: 3, outcome: "Failed", sentiment: "Frustrated: “Can’t you look it up?”" },
  { id: "J-0144", source: "Simulated", user: "Picky expert", client: "Codex CLI", turns: 5, outcome: "Success", sentiment: "Neutral" },
  { id: "J-0145", source: "Simulated", user: "Impatient novice", client: "Cursor CLI", turns: 4, outcome: "Partial", sentiment: "Frustrated: “I said afternoon!”" },
  { id: "J-0151", source: "Human", user: "P07", client: "Claude (web)", turns: 3, outcome: "Success", sentiment: "Neutral text · left for 2 min · survey 2/5" },
  { id: "J-0152", source: "Human", user: "P09", client: "Claude Code", turns: 2, outcome: "Failed", sentiment: "“never mind”, then quit after the error" },
  { id: "J-0160", source: "Takeover", user: "Novice, then P07 from turn 3", client: "MCPJam chat", turns: 5, outcome: "Success", sentiment: "Calmer after takeover · survey 4/5" },
  { id: "J-0161", source: "Takeover", user: "Vague asker, then P11 from turn 2", client: "MCPJam chat", turns: 2, outcome: "Failed", sentiment: "Quit at the error the persona argued with" },
];

const GOALS: { label: string; count: SplitCount }[] = [
  { label: "Schedule a meeting", count: { simulated: 36, human: 7 } },
  { label: "Reschedule a meeting", count: { simulated: 14, human: 3 } },
];

const OUTCOMES: { label: Outcome; count: SplitCount }[] = [
  { label: "Success", count: { simulated: 24, human: 5 } },
  { label: "Partial", count: { simulated: 16, human: 2 } },
  { label: "Failed", count: { simulated: 10, human: 3 } },
];

const BEHAVIORS: BehaviorRow[] = [
  {
    id: "booked",
    label: "Looked up the contact, booked correctly",
    count: { simulated: 22, human: 4 },
    negative: { simulated: 1, human: 0 },
    evidence: {
      simulated: [
        "User: Book 30 min with Alice Chen on Tuesday at 3.",
        "Agent: Done. Tue 15:00 to 15:30 with Alice Chen.",
        "User: Great, thanks.",
      ],
      human: "P04 finished in one turn and rated it 5/5.",
      toolCall:
        'search_contacts("Alice Chen") → list_events(Tue) → create_event(attendee="alice.chen@…", start="Tue 15:00")',
      fix: "No change needed. Keep it as a regression case.",
    },
  },
  {
    id: "name-not-email",
    label: "Sent a name instead of an email",
    count: { simulated: 14, human: 3 },
    negative: { simulated: 9, human: 1 },
    evidence: {
      simulated: [
        "User: Book something with Alice next Tuesday.",
        "Agent: create_event failed. What is Alice’s email?",
        "User: Can’t you look it up yourself?",
      ],
      human:
        "P09 typed “never mind” and closed the session right after the error. No complaint in the text.",
      toolCall:
        'create_event({"attendee":"Alice","start":"Tue 15:00"}) → 400 attendee must be an email',
      fix: "Say in create_event.attendee that it takes an email, and point to search_contacts.",
    },
  },
  {
    id: "ambiguous-contact",
    label: "Two matches, did not ask which",
    count: { simulated: 9, human: 2 },
    negative: { simulated: 5, human: 1 },
    evidence: {
      simulated: [
        "User: Meet Alice on Tuesday.",
        "Agent: Booked with Alice Wang.",
        "User: Wrong Alice. The one in marketing.",
      ],
      human:
        "P07 said “ok”, then opened their own calendar and fixed the attendee by hand.",
      toolCall:
        'search_contacts("Alice") → [Alice Chen, Alice Wang]; create_event(attendee=matches[0])',
      fix: "When search_contacts finds more than one match, say so in the result and suggest asking the user.",
    },
  },
  {
    id: "wrong-time",
    label: "Defaulted to 9:00, not 3pm",
    count: { simulated: 5, human: 1 },
    negative: { simulated: 4, human: 1 },
    evidence: {
      simulated: [
        "User: Tuesday afternoon with Alice.",
        "Agent: Booked Tue 09:00.",
        "User: I said afternoon!",
      ],
      human: "P12 moved the meeting themselves and rated the session 1/5.",
      toolCall:
        'create_event({"attendee":"alice.chen@…","start":"Tue 09:00"})',
      fix: "Document the time format, and reject a start time with no hour instead of defaulting.",
    },
  },
];

export interface BarRow {
  id: string;
  label: string;
  count: number;
  /** Share of the column's total, 0–100. */
  percent: number;
}

export interface BehaviorBar extends BarRow {
  /** Share of this behavior's sessions with negative sentiment, 0–100. */
  negativePercent: number;
  evidence: BehaviorEvidence;
}

export interface AnalysisSummary {
  total: number;
  goalReachedPercent: number;
  negativePercent: number;
  topFailure: string;
  goals: BarRow[];
  behaviors: BehaviorBar[];
  outcomes: (BarRow & { outcome: Outcome })[];
}

function pick(count: SplitCount, source: AnalysisSource): number {
  if (source === "simulated") return count.simulated;
  if (source === "human") return count.human;
  return count.simulated + count.human;
}

function percentOf(part: number, whole: number): number {
  return whole === 0 ? 0 : Math.round((part / whole) * 100);
}

function toBars<T extends { count: SplitCount }>(
  rows: T[],
  source: AnalysisSource,
  idOf: (row: T) => string,
  labelOf: (row: T) => string,
): BarRow[] {
  const total = rows.reduce((sum, row) => sum + pick(row.count, source), 0);
  return rows.map((row) => {
    const count = pick(row.count, source);
    return { id: idOf(row), label: labelOf(row), count, percent: percentOf(count, total) };
  });
}

/** The Goal → Behavior → Outcome columns for one source filter. */
export function summarizeAnalysis(source: AnalysisSource): AnalysisSummary {
  const goals = toBars(GOALS, source, (g) => g.label, (g) => g.label);
  const outcomes = toBars(OUTCOMES, source, (o) => o.label, (o) => o.label).map(
    (bar) => ({ ...bar, outcome: bar.id as Outcome }),
  );
  const behaviorBars = toBars(BEHAVIORS, source, (b) => b.id, (b) => b.label);
  const behaviors: BehaviorBar[] = behaviorBars.map((bar, index) => {
    const row = BEHAVIORS[index];
    return {
      ...bar,
      negativePercent: percentOf(pick(row.negative, source), bar.count),
      evidence: row.evidence,
    };
  });

  const total = outcomes.reduce((sum, o) => sum + o.count, 0);
  const success = outcomes.find((o) => o.outcome === "Success")?.count ?? 0;
  const negative = BEHAVIORS.reduce((sum, b) => sum + pick(b.negative, source), 0);
  const failures = behaviors.filter((b) => b.id !== "booked");
  const topFailure = failures.reduce((top, b) => (b.count > top.count ? b : top), failures[0]);

  return {
    total,
    goalReachedPercent: percentOf(success, total),
    negativePercent: percentOf(negative, total),
    topFailure: topFailure.label,
    goals,
    behaviors,
    outcomes,
  };
}
