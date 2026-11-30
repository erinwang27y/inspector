import { Plus } from "lucide-react";
import { Badge } from "@mcpjam/design-system/badge";
import { Button } from "@mcpjam/design-system/button";
import { DEMO_CLIENTS, DEMO_SERVERS } from "./journeys-demo-data";
import { Code, Panel, ViewHeader } from "./journeys-demo-parts";

export function ClientsView({ onOpenPlayground }: { onOpenPlayground: () => void }) {
  const readyClients = DEMO_CLIENTS.filter((client) => client.ready);
  const combinations = DEMO_SERVERS.length * readyClients.length;

  return (
    <div className="flex flex-col gap-4">
      <ViewHeader title="Connect the experiment">
        Choose one MCP server and the hosts that will run the same task. Pin
        the model so a host difference stays interpretable.
      </ViewHeader>

      <div className="grid gap-4 md:grid-cols-2">
        <Panel
          title="MCP servers"
          action={
            <Button variant="outline" size="sm">
              <Plus aria-hidden="true" />
              Add server
            </Button>
          }
        >
          {DEMO_SERVERS.map((server) => (
            <div key={server.name} className="flex flex-col gap-2 rounded-md border border-border p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-medium">{server.name}</span>
                <Badge variant="secondary">{server.transport}</Badge>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {server.tools.map((tool) => (
                  <Code key={tool}>{tool}</Code>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">{server.note}</p>
            </div>
          ))}
        </Panel>

        <Panel
          title="Hosts"
          action={
            <Button variant="outline" size="sm">
              <Plus aria-hidden="true" />
              Add client
            </Button>
          }
        >
          {DEMO_CLIENTS.map((client) => (
            <div key={client.name} className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border p-3">
              <div className="flex flex-col">
                <span className="font-medium">{client.name}</span>
                <span className="text-xs text-muted-foreground">
                  Model: <span className="font-code">{client.model}</span>
                </span>
              </div>
              <Badge variant={client.ready ? "secondary" : "outline"}>
                {client.ready ? "Ready" : "Setup not checked"}
              </Badge>
            </div>
          ))}
        </Panel>
      </div>

      <Panel>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm">
            <span className="font-medium">
              {DEMO_SERVERS.length} servers × {readyClients.length} ready clients ={" "}
              {combinations} combinations.
            </span>{" "}
              <span className="text-muted-foreground">
              Copilot CLI joins once its MCP setup is checked.
            </span>
          </p>
          <Button onClick={onOpenPlayground}>Compare the fixed task</Button>
        </div>
      </Panel>
    </div>
  );
}
