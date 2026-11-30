import { useState } from "react";
import { Button } from "@mcpjam/design-system/button";
import { cn } from "@mcpjam/design-system/cn";
import {
  summarizeAnalysis,
  type AnalysisSource,
  type BarRow,
} from "./journeys-demo-data";
import { ChoiceChips, Code, Meter, OUTCOME_BAR, Panel, ViewHeader } from "./journeys-demo-parts";

const SOURCE_LABEL: Record<AnalysisSource, string> = {
  all: "All sources",
  simulated: "Simulated",
  human: "Human",
};

export function AnalysisView({ onRerun }: { onRerun: () => void }) {
  const [source, setSource] = useState<AnalysisSource>("all");
  const [behaviorId, setBehaviorId] = useState("name-not-email");
  const summary = summarizeAnalysis(source);
  const selected =
    summary.behaviors.find((behavior) => behavior.id === behaviorId) ?? summary.behaviors[0];

  const kpis = [
    { label: "Sessions", value: String(summary.total) },
    { label: "Goal reached", value: `${summary.goalReachedPercent}%` },
    { label: "Top failure", value: summary.topFailure },
    { label: "Negative sentiment", value: `${summary.negativePercent}%` },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <ViewHeader title="Session flow">
          Where sessions went from Goal → Behavior → Outcome, with Sentiment
          laid over each behavior. Pick a behavior to inspect its evidence.
        </ViewHeader>
        <ChoiceChips
          label="Filter by source"
          value={source}
          onChange={setSource}
          options={(Object.keys(SOURCE_LABEL) as AnalysisSource[]).map((key) => ({
            value: key,
            label: SOURCE_LABEL[key],
          }))}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <Panel key={kpi.label} className="gap-1">
            <span className="text-xs font-medium text-muted-foreground">{kpi.label}</span>
            <span className="text-lg font-semibold">{kpi.value}</span>
          </Panel>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
          <Panel title="Goal">
          {summary.goals.map((goal) => (
            <BarLine key={goal.id} row={goal} barClassName="bg-muted-foreground" />
          ))}
        </Panel>

        <Panel title="Behavior">
          {summary.behaviors.map((behavior) => {
            const isSelected = behavior.id === selected.id;
            return (
              <button
                key={behavior.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setBehaviorId(behavior.id)}
                className={cn(
                  "flex flex-col gap-1.5 rounded-md border p-2.5 text-left transition-colors",
                  isSelected ? "border-foreground bg-accent" : "border-border hover:bg-accent",
                )}
              >
                <BarLine row={behavior} />
                <span className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="w-12">
                    <Meter
                      percent={behavior.negativePercent}
                      className="bg-destructive"
                      label={`${behavior.label} negative sentiment`}
                    />
                  </span>
                  {behavior.negativePercent}% negative
                </span>
              </button>
            );
          })}
        </Panel>

        <Panel title="Outcome">
          {summary.outcomes.map((outcome) => (
            <BarLine key={outcome.id} row={outcome} barClassName={OUTCOME_BAR[outcome.outcome]} />
          ))}
        </Panel>
      </div>

      <Panel
        title={`Evidence · ${selected.label}`}
        action={<span className="text-xs text-muted-foreground">{SOURCE_LABEL[source]} · sample data</span>}
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-muted-foreground">Simulated user</span>
            {selected.evidence.simulated.map((line) => (
              <p key={line} className="rounded-md bg-muted px-3 py-1.5 text-sm">
                {line}
              </p>
            ))}
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-muted-foreground">Real user</span>
            <p className="rounded-md bg-muted px-3 py-1.5 text-sm">{selected.evidence.human}</p>
            <span className="mt-2 text-xs font-medium text-muted-foreground">Tool call</span>
            <Code>{selected.evidence.toolCall}</Code>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-md bg-info/10 px-3 py-2.5">
          <p className="text-sm">
            <span className="font-medium">Suggested fix:</span> {selected.evidence.fix}
          </p>
          <Button onClick={onRerun}>Rerun after the fix</Button>
        </div>
      </Panel>
    </div>
  );
}

function BarLine({ row, barClassName }: { row: BarRow; barClassName?: string }) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between gap-2 text-sm">
        <span>{row.label}</span>
        <span className="font-medium">{row.count}</span>
      </div>
      <Meter percent={row.percent} className={barClassName} label={`${row.label}: ${row.percent}%`} />
    </div>
  );
}
