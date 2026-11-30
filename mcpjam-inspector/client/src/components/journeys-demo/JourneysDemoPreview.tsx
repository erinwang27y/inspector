import { useState } from "react";
import { Cable, ChevronDown, FlaskConical, MessageCircle, Network, Workflow } from "lucide-react";
import { Button } from "@mcpjam/design-system/button";
import { AppChromePanel } from "@/components/app-chrome-panel";
import { NavMain } from "@/components/sidebar/nav-main";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@mcpjam/design-system/tabs";
import { AnalysisView } from "./AnalysisView";
import { ClientsView } from "./ClientsView";
import { JourneysView } from "./JourneysView";
import { PlaygroundView } from "./PlaygroundView";
import { HostLogo } from "./journeys-demo-parts";
import { DEMO_SESSIONS, PLAYGROUND_RUNS } from "./journeys-demo-data";

type DemoView = "clients" | "playground" | "journeys" | "analysis";

function isDemoView(value: string): value is DemoView {
  return value === "clients" || value === "playground" || value === "journeys" || value === "analysis";
}

/**
 * Dev-only mockup of the Connect → Compare → Swarm → Session flow, reachable
 * at `/__preview/journeys` while the dev server runs.
 *
 * Mounted from `app-bootstrap.tsx` ahead of the auth and Convex providers, so
 * it needs no sign-in. Every value comes from `journeys-demo-data.ts`.
 */
export function JourneysDemoPreview() {
  const [view, setView] = useState<DemoView>("clients");

  return (
    <div className="min-h-screen bg-sidebar text-foreground">
      <SidebarProvider defaultOpen>
        <DemoSidebar view={view} onChange={setView} />
        <SidebarInset className="bg-sidebar flex min-h-0 flex-col">
          <DemoHeader />
          <AppChromePanel headerHidden={false}>
            <div className="flex min-h-0 flex-1">
              <DemoWorkbenchPane view={view} />
              <div className="min-w-0 flex-1 overflow-auto">
                <div className="flex flex-col gap-5 px-4 py-6 lg:px-6">
                <Tabs
                  value={view}
                  onValueChange={(next) => {
                    if (isDemoView(next)) setView(next);
                  }}
                  className="gap-5"
                >
                  <TabsList className="sr-only">
                    <TabsTrigger value="clients">Connect</TabsTrigger>
                    <TabsTrigger value="playground">Compare</TabsTrigger>
                    <TabsTrigger value="journeys">Swarm mode</TabsTrigger>
                    <TabsTrigger value="analysis">Session flow</TabsTrigger>
                  </TabsList>
                  <TabsContent value="clients">
                    <ClientsView onOpenPlayground={() => setView("playground")} />
                  </TabsContent>
                  <TabsContent value="playground">
                    <PlaygroundView onRunAsJourney={() => setView("journeys")} />
                  </TabsContent>
                  <TabsContent value="journeys">
                    <JourneysView onOpenAnalysis={() => setView("analysis")} />
                  </TabsContent>
                  <TabsContent value="analysis">
                    <AnalysisView onRerun={() => setView("playground")} />
                  </TabsContent>
                </Tabs>
                </div>
              </div>
            </div>
          </AppChromePanel>
        </SidebarInset>
        </SidebarProvider>
    </div>
  );
}

function DemoHeader() {
  return (
    <header className="flex h-12 shrink-0 items-center justify-between gap-3 px-4 lg:px-6">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <SidebarTrigger className="-ml-1 md:hidden" aria-label="Open menu" />
        <span className="font-medium text-foreground">Interaction lab</span>
        <span aria-hidden="true">/</span>
        <span className="font-code text-xs">calendar-mcp</span>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="chrome" size="sm">
          <MessageCircle aria-hidden="true" />
          Ask
        </Button>
      </div>
    </header>
  );
}

function DemoSidebar({ view, onChange }: { view: DemoView; onChange: (view: DemoView) => void }) {
  const exploreItems = [
    { value: "clients" as const, title: "Connect", icon: Cable },
    { value: "playground" as const, title: "Compare", icon: FlaskConical },
  ];
  const measureItems = [
    { value: "journeys" as const, title: "Swarm mode", icon: Network },
    { value: "analysis" as const, title: "Session flow", icon: Workflow },
  ];

  return (
    <Sidebar collapsible="icon" className="group-data-[side=left]:border-r-0">
      <SidebarHeader className="gap-2 px-2 pt-3 pb-2">
        <div className="flex items-center gap-2 px-2 py-2">
          <img src="/mcp_jam_dark.png" alt="MCPJam" className="h-4 w-auto" />
        </div>
        <button
          type="button"
          className="flex items-center justify-between gap-2 rounded-md px-2 py-2 text-left text-sm hover:bg-sidebar-accent"
        >
          <span className="size-8 shrink-0 rounded-md bg-primary/20" aria-hidden="true" />
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate font-medium">Default</span>
          </span>
          <ChevronDown aria-hidden="true" className="size-4 shrink-0" />
        </button>
      </SidebarHeader>
      <SidebarContent className="gap-0">
        <NavMain
          label="Explore"
          items={exploreItems.map((item) => ({ ...item, url: `#${item.value}`, isActive: view === item.value }))}
          onItemClick={(url) => {
            const next = url.replace(/^#/, "");
            if (isDemoView(next)) onChange(next);
          }}
        />
        <div className="mx-4 border-t border-sidebar-border/60" />
        <NavMain
          label="Measure"
          items={measureItems.map((item) => ({ ...item, url: `#${item.value}`, isActive: view === item.value }))}
          onItemClick={(url) => {
            const next = url.replace(/^#/, "");
            if (isDemoView(next)) onChange(next);
          }}
        />
      </SidebarContent>
      <SidebarFooter>
        <div className="border-t border-sidebar-border px-2 pt-3 text-xs text-sidebar-foreground/60 group-data-[collapsible=icon]:hidden">
          <div className="flex items-center justify-between">
            <span>Replay 0142</span>
            <span className="size-1.5 rounded-full bg-success" aria-label="Ready" />
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

function DemoWorkbenchPane({ view }: { view: DemoView }) {
  const paneTabs = view === "playground" ? ["Tools", "Events", "Sessions"] : ["Overview", "Sessions"];
  const [paneTab, setPaneTab] = useState(paneTabs[0]);
  const activeTab = paneTabs.includes(paneTab) ? paneTab : paneTabs[0];

  const rows = activeTab === "Events"
    ? [
        { title: "create_event", detail: "400 · attendee must be an email" },
        { title: "search_contacts", detail: "2 matches · Alice" },
        { title: "list_events", detail: "Tue · 148ms" },
      ]
    : activeTab === "Sessions"
      ? DEMO_SESSIONS.slice(0, 5).map((session) => ({
          title: session.id,
          detail: `${session.source} · ${session.outcome}`,
        }))
      : view === "clients"
        ? [
            { title: "calendar-mcp", detail: "HTTP · 3 tools" },
            { title: "excalidraw-mcp", detail: "MCP App · 2 tools" },
          ]
        : view === "playground"
          ? (PLAYGROUND_RUNS[0]?.steps ?? []).map((step) => ({ title: step, detail: "MCP tool" }))
          : view === "journeys"
            ? [
                { title: "Impatient novice", detail: "Simulated · 10 runs" },
                { title: "Vague asker", detail: "Simulated · 10 runs" },
                { title: "Picky expert", detail: "Simulated · 10 runs" },
              ]
            : [
                { title: "Goal", detail: "43 sessions" },
                { title: "Behavior", detail: "4 paths" },
                { title: "Outcome", detail: "48% reached" },
                { title: "Sentiment", detail: "37% negative" },
              ];

  return (
    <aside className="hidden w-72 shrink-0 flex-col border-r border-border bg-background/40 lg:flex">
      <div className="flex h-10 items-center gap-1 border-b border-border px-2">
        {paneTabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setPaneTab(tab)}
            className={`rounded-md px-2.5 py-1.5 text-xs font-medium ${activeTab === tab ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-accent"}`}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-3 overflow-auto p-3">
        <span className="text-xs font-medium text-muted-foreground">{activeTab}</span>
        <div className="rounded-md border border-border bg-card px-3 py-2 text-sm">
          <span className="flex items-center gap-2">
            {view === "playground" ? <HostLogo name="Claude Code" /> : null}
          {view === "playground" ? "Claude Code" : view === "journeys" ? "Calendar basics" : view === "analysis" ? "All sources" : "MCP servers"}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-muted-foreground">{activeTab === "Tools" ? "Tools" : "Recent"}</span>
          {activeTab === "Tools" ? <Button size="sm">Run</Button> : null}
        </div>
        <div className="flex flex-col gap-1">
          {rows.map((row, index) => (
            <button
              key={row.title}
              type="button"
              className={`rounded-md px-2.5 py-2 text-left text-sm hover:bg-accent ${index === 0 ? "bg-accent" : ""}`}
            >
              <span className="block truncate font-medium">{row.title}</span>
              <span className="block truncate text-xs text-muted-foreground">{row.detail}</span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
