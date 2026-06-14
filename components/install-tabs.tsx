"use client";

import { useState } from "react";

type Client = "claude-code" | "cursor" | "windsurf" | "claude-desktop";

const TABS: { id: Client; label: string; command: string; lang: "bash" | "json" }[] = [
  {
    id: "claude-code",
    label: "Claude Code",
    lang: "bash",
    command: `claude mcp add --transport http muapi \\
  https://api.muapi.ai/mcp \\
  --header "Authorization: Bearer YOUR_MUAPI_KEY"`
  },
  {
    id: "cursor",
    label: "Cursor",
    lang: "json",
    command: `{
  "mcpServers": {
    "muapi": {
      "url": "https://api.muapi.ai/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_MUAPI_KEY"
      }
    }
  }
}`
  },
  {
    id: "windsurf",
    label: "Windsurf",
    lang: "json",
    command: `{
  "mcpServers": {
    "muapi": {
      "serverUrl": "https://api.muapi.ai/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_MUAPI_KEY"
      }
    }
  }
}`
  },
  {
    id: "claude-desktop",
    label: "Claude Desktop",
    lang: "json",
    command: `{
  "mcpServers": {
    "muapi": {
      "url": "https://api.muapi.ai/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_MUAPI_KEY"
      }
    }
  }
}`
  }
];

export function InstallTabs() {
  const [active, setActive] = useState<Client>("claude-code");
  const tab = TABS.find((t) => t.id === active)!;

  return (
    <div className="card overflow-hidden p-0">
      <div className="flex flex-wrap gap-1 border-b border-ink-800 bg-ink-950/50 px-2 py-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className={
              "rounded-md px-3 py-1.5 text-xs font-medium transition " +
              (t.id === active
                ? "bg-ink-800 text-ink-50"
                : "text-ink-400 hover:text-ink-100")
            }
          >
            {t.label}
          </button>
        ))}
      </div>
      <pre className="overflow-x-auto p-5 text-[13px] leading-relaxed text-ink-100">
        <code className="font-mono">{tab.command}</code>
      </pre>
      <div className="border-t border-ink-800 bg-ink-950/40 px-5 py-3 text-xs text-ink-400">
        Plak in je MCP client config. Vervang{" "}
        <code className="rounded bg-ink-800 px-1 py-0.5 text-ink-200">
          YOUR_MUAPI_KEY
        </code>{" "}
        met je key van{" "}
        <a
          href="https://muapi.ai/dashboard/keys"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent-400 hover:text-accent-300"
        >
          muapi.ai/dashboard/keys
        </a>
        .
      </div>
    </div>
  );
}
