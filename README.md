# agentledev-muapi-mcp-server

Landing page + live demo for the [muapi MCP server](https://github.com/SamurAIGPT/muapi-mcp-server).

19 MCP tools, 100+ generative AI models, exposed via the Model Context Protocol for Claude / Cursor / Windsurf / Claude Desktop.

## Stack

- Next.js 15 (App Router) + TypeScript + Tailwind CSS
- No external state, no DB, no auth
- The demo API routes proxy directly to `https://api.muapi.ai` (no worker required for preview)

## Env

```
MUAPIAPP_API_KEY=sk-...      # from muapi.ai/dashboard/keys (server-only)
MUAPI_BASE_URL=https://api.muapi.ai/api/v1   # optional override
```

## Develop

```bash
bun install
bun run dev
```

## Deploy

Linked to Vercel project `agentledev-muapi-mcp-server` on the `agentle` team.

## License

Site code: see LICENSE.
muapi MCP server: MIT, Copyright (c) 2025 SamurAIGPT.
