import { useState } from "react";
import { Button } from "@mcpjam/design-system/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@mcpjam/design-system/table";
import { DEMO_SESSIONS, type SessionSource } from "./journeys-demo-data";
import { ChoiceChips, OutcomePill, Panel, SourceBadge, ViewHeader } from "./journeys-demo-parts";

type NewSource = "simulated" | "human" | "takeover";
type SessionFilter = "all" | NewSource;

const NEW_SOURCES: Record<NewSource, { label: string; description: string; field: string; value: string; clients: string; action: string }> = {
  simulated: {
    label: "Simulated",
    description: "An LLM plays the user from a persona. Cheap, repeatable, and runs in parallel.",
    field: "Personas",
    value: "Impatient novice · Vague asker · Picky expert",
    clients: "Claude Code · Codex CLI · Cursor CLI",
    action: "Start 30 runs",
  },
  human: {
    label: "Human",
    description:
      "A real user opens a share link and does the tasks in their own client. The MCPJam gateway records the tool calls; the user shares the chat and answers a short survey at the end.",
    field: "Share link",
    value: "https://[gateway]/s/[STUDY-ID]",
    clients: "Claude (web) · Claude Code",
    action: "Copy share link",
  },
  takeover: {
    label: "Takeover",
    description:
      "A simulated user starts, and a real user takes over at any turn. The session forks, so you can compare what the persona did with what the person did.",
    field: "Take over at",
    value: "Turn 2, or when the simulated user hits an error",
    clients: "MCPJam chat",
    action: "Start and invite",
  },
};

const FILTER_SOURCE: Record<SessionFilter, SessionSource | null> = {
  all: null,
  simulated: "Simulated",
  human: "Human",
  takeover: "Takeover",
};

export function JourneysView({ onOpenAnalysis }: { onOpenAnalysis: () => void }) {
  const [newSource, setNewSource] = useState<NewSource>("simulated");
  const [filter, setFilter] = useState<SessionFilter>("all");
  const selected = NEW_SOURCES[newSource];
  const filterSource = FILTER_SOURCE[filter];
  const sessions = filterSource
    ? DEMO_SESSIONS.filter((session) => session.source === filterSource)
    : DEMO_SESSIONS;

  return (
    <div className="flex flex-col gap-4">
      <ViewHeader title="Swarm mode">
        Generate repeatable simulated sessions, invite a real participant, or
        hand a run from a simulated user to a person. Every session keeps its
        source so the cohorts can be compared later.
      </ViewHeader>

      <Panel title="Start a session cohort">
        <ChoiceChips
          label="Who plays the user"
          value={newSource}
          onChange={setNewSource}
          options={(Object.keys(NEW_SOURCES) as NewSource[]).map((key) => ({
            value: key,
            label: NEW_SOURCES[key].label,
          }))}
        />
        <p className="text-sm text-muted-foreground">{selected.description}</p>
        <dl className="grid gap-3 md:grid-cols-3">
          <Field term="Task set" detail="Calendar basics · 6 tasks" />
          <Field term={selected.field} detail={selected.value} />
          <Field term="Clients" detail={selected.clients} />
        </dl>
        <div>
          <Button>{selected.action}</Button>
        </div>
      </Panel>

      <Panel
        title={`Where sessions went · ${sessions.length}`}
        action={
          <ChoiceChips
            label="Filter sessions by source"
            value={filter}
            onChange={setFilter}
            options={[
              { value: "all", label: "All" },
              { value: "simulated", label: "Simulated" },
              { value: "human", label: "Human" },
              { value: "takeover", label: "Takeover" },
            ]}
          />
        }
      >
        <div className="overflow-x-auto">
          <Table className="min-w-[760px]">
            <TableHeader>
              <TableRow>
                <TableHead>Session</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Turns</TableHead>
                <TableHead>Outcome</TableHead>
                <TableHead>Sentiment</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sessions.map((session) => (
                <TableRow key={session.id}>
                  <TableCell className="font-code text-xs">{session.id}</TableCell>
                  <TableCell>
                    <SourceBadge source={session.source} />
                  </TableCell>
                  <TableCell>{session.user}</TableCell>
                  <TableCell>{session.client}</TableCell>
                  <TableCell>{session.turns}</TableCell>
                  <TableCell>
                    <OutcomePill outcome={session.outcome} />
                  </TableCell>
                  <TableCell className="whitespace-normal text-muted-foreground">
                    {session.sentiment}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div>
          <Button variant="outline" onClick={onOpenAnalysis}>
            Open session flow
          </Button>
        </div>
      </Panel>
    </div>
  );
}

function Field({ term, detail }: { term: string; detail: string }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-xs font-medium text-muted-foreground">{term}</dt>
      <dd className="break-words rounded-md border border-border px-3 py-2 text-sm">{detail}</dd>
    </div>
  );
}
