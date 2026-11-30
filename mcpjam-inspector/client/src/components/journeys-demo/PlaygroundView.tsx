import { Badge } from "@mcpjam/design-system/badge";
import { Button } from "@mcpjam/design-system/button";
import { PLAYGROUND_RUNS, PLAYGROUND_SCRIPT } from "./journeys-demo-data";
import { Code, HostLogo, Meter, OUTCOME_BAR, OutcomePill, Panel, ViewHeader } from "./journeys-demo-parts";

export function PlaygroundView({ onRunAsJourney }: { onRunAsJourney: () => void }) {
  const runsPerClient = PLAYGROUND_RUNS[0]?.runs ?? 0;

  return (
    <div className="flex flex-col gap-4">
      <ViewHeader title="Compare the fixed task">
        One task, side by side across hosts, {runsPerClient} replays each. The
        comparison keeps Behavior and Outcome together. Human sentiment enters
        in the session flow.
      </ViewHeader>

      <Panel>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <span className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">Fixed task · calendar-mcp</span>
            <span>“{PLAYGROUND_SCRIPT}”</span>
          </div>
          <Badge variant="secondary">{runsPerClient} runs per client</Badge>
        </div>
      </Panel>

      <div className="grid gap-4 md:grid-cols-3">
        {PLAYGROUND_RUNS.map((run) => {
          const percent = Math.round((run.passed / run.runs) * 100);
          return (
            <Panel key={run.client}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="flex items-center gap-2 font-semibold">
                  <HostLogo name={run.client} />
                  {run.client}
                </span>
                <span className="font-code text-xs text-muted-foreground">{run.model}</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Goal reached</span>
                  <span className="font-medium text-foreground">
                    {run.passed} / {run.runs}
                  </span>
                </div>
                <Meter
                  percent={percent}
                  className={OUTCOME_BAR[run.outcome]}
                  label={`${run.client} goal reached`}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-muted-foreground">Behavior</span>
                {run.steps.map((step) => (
                  <Code key={step}>{step}</Code>
                ))}
                <p className="text-sm">{run.behavior}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-muted-foreground">Outcome</span>
                <OutcomePill outcome={run.outcome} />
              </div>
            </Panel>
          );
        })}
      </div>

      <Panel className="bg-info/10">
        <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm">
            <span className="font-medium">Trace finding:</span>{" "}
            <span className="font-code">create_event.attendee</span> doesn&apos;t
            say it takes an email.
          </p>
          <Button onClick={onRunAsJourney}>Run as a journey</Button>
        </div>
      </Panel>
    </div>
  );
}
