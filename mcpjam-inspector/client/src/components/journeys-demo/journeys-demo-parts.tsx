import type { ReactNode } from "react";
import { ArrowRight, Bot, Hand, User } from "lucide-react";
import { Badge } from "@mcpjam/design-system/badge";
import { Button } from "@mcpjam/design-system/button";
import { cn } from "@mcpjam/design-system/cn";
import type { Outcome, SessionSource } from "./journeys-demo-data";

const OUTCOME_TINT: Record<Outcome, { surface: string; dot: string }> = {
  Success: { surface: "bg-success/10", dot: "bg-success" },
  Partial: { surface: "bg-warning/15", dot: "bg-warning" },
  Failed: { surface: "bg-destructive/10", dot: "bg-destructive" },
};

export const OUTCOME_BAR: Record<Outcome, string> = {
  Success: "bg-success",
  Partial: "bg-warning",
  Failed: "bg-destructive",
};

/** Status on a tint with the reading foreground, per DESIGN.md. */
export function OutcomePill({ outcome }: { outcome: Outcome }) {
  const tint = OUTCOME_TINT[outcome];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium text-foreground",
        tint.surface,
      )}
    >
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", tint.dot)} />
      {outcome}
    </span>
  );
}

const SOURCE_ICON: Record<SessionSource, typeof Bot> = {
  Simulated: Bot,
  Human: User,
  Takeover: Hand,
};

export function SourceBadge({ source }: { source: SessionSource }) {
  const Icon = SOURCE_ICON[source];
  return (
    <Badge variant="outline" className="gap-1">
      <Icon aria-hidden="true" className="size-3" />
      {source}
    </Badge>
  );
}

export function Meter({
  percent,
  className,
  label,
}: {
  percent: number;
  className?: string;
  label: string;
}) {
  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      className="h-2 w-full overflow-hidden rounded-full bg-muted"
    >
      <div
        className={cn("h-full rounded-full bg-primary", className)}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}

export function Panel({
  title,
  action,
  children,
  className,
}: {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "flex flex-col gap-3 rounded-lg border border-border bg-card p-4 text-card-foreground",
        className,
      )}
    >
      {title || action ? (
        <div className="flex flex-wrap items-center justify-between gap-2">
          {title ? <h2 className="text-sm font-semibold">{title}</h2> : <span />}
          {action}
        </div>
      ) : null}
      {children}
    </section>
  );
}

export function ViewHeader({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <h1 className="text-xl font-semibold text-foreground">{title}</h1>
      <p className="max-w-3xl text-sm text-muted-foreground">{children}</p>
    </div>
  );
}

export function DemoIntro({ onStart }: { onStart: () => void }) {
  return (
    <section className="grid gap-5 rounded-lg border border-border bg-card p-5 text-card-foreground md:grid-cols-[1.4fr_0.6fr] md:p-6">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
          <span className="size-2 rounded-full bg-success" aria-hidden="true" />
          Open-source interaction lab
        </div>
        <div className="flex max-w-2xl flex-col gap-2">
          <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
            See where one MCP task diverges.
          </h1>
          <p className="max-w-xl text-sm leading-6 text-muted-foreground">
            Replay the same server and task across local hosts, then follow the
            evidence from tool call to user experience.
          </p>
        </div>
        <div>
          <Button onClick={onStart}>
            Start with a fixed task
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
      </div>
      <div className="flex flex-col justify-between gap-4 rounded-md border border-border bg-muted/40 p-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
            Replay ready
          </span>
          <Badge variant="secondary">Sample run</Badge>
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-code text-sm">calendar-mcp</span>
          <span className="text-sm text-muted-foreground">
            Book 30 minutes with Alice next Tuesday at 3pm.
          </span>
        </div>
        <dl className="grid grid-cols-3 gap-2 border-t border-border pt-3">
          <DemoStat value="3" label="hosts" />
          <DemoStat value="5×" label="replays" />
          <DemoStat value="1" label="task" />
        </dl>
      </div>
    </section>
  );
}

function DemoStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-lg font-semibold">{value}</span>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

export function Code({ children }: { children: ReactNode }) {
  return (
    <code className="break-all rounded-md bg-muted px-2 py-1 font-code text-xs text-foreground">
      {children}
    </code>
  );
}

const HOST_LOGO: Record<string, string> = {
  "Claude Code": "/claude_code_logo.png",
  "Cursor CLI": "/cursor_logo.png",
  "Codex CLI": "/codex-logo.svg",
  Claude: "/claude_logo.png",
  Cursor: "/cursor_logo.png",
  Codex: "/codex-logo.svg",
};

export function HostLogo({ name }: { name: string }) {
  const src = HOST_LOGO[name] ?? HOST_LOGO[Object.keys(HOST_LOGO).find((key) => name.startsWith(key)) ?? ""];
  return src ? <img src={src} alt="" aria-hidden="true" className="size-5 shrink-0 object-contain" /> : null;
}

/** A row of pill buttons where one is selected. */
export function ChoiceChips<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-1.5">
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              "h-8 rounded-full border px-3 text-xs font-medium transition-colors",
              selected
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-background text-foreground hover:bg-accent",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
