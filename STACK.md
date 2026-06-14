# STACK — muapi-mcp-server lane context

Lane-relevant context for the `web4lane` build of `muapi-mcp-server`.
This is what the Next.js build needs to know to wire the source
Python server into a deployable demo + landing page. The source is a
FastAPI app with no `package.json` and no `requirements.txt`; the
landing page is a Next.js 15 site that proxies to a worker running
the FastAPI server.

## Source shape
- `mcp_server.py` — single FastAPI file, ~476 lines, defines 19 MCP
  tools via `models.json` (which is NOT in the repo).
- `mcp.json` — example MCP client config pointing at the hosted
  `https://api.muapi.ai/mcp`.
- `Dockerfile` — `python:3.11-slim`, copies `mcp_server.py`, installs
  `fastapi uvicorn requests pydantic`, exposes 8000.
- `smithery.yaml` — Smithery manifest (we are NOT shipping the NL
  build via Smithery; this is for reference).
- `LICENSE` — MIT (the README incorrectly says ISC — trust the file).
- `assets/logo-400.png` — 400×400 logo, ship in the NL site as the
  `muapi` mark.
- `.cursor-plugin/plugin.json` — Cursor plugin manifest (out of scope
  for NL landing page).
- `LAUNCHGUIDE.md` — MCP Marketplace listing copy. Good source for
  tool descriptions.

## Locked source deps
| Dep | Source version | Notes |
| --- | --- | --- |
| `fastapi` | latest | Pin `>=0.110`. Source uses `@app.on_event("startup")` which is deprecated in 0.110+ — keep, or migrate to lifespan handler. |
| `uvicorn` | latest | `uvicorn[standard]` for `httptools` + `uvloop`. |
| `pydantic` | latest | Pin `>=2.0` for the v2 model syntax the source uses. |
| `requests` | latest | Source uses sync `requests.get` in `poll_result`. NL worker swaps to `httpx.AsyncClient`. |
| `python` | 3.11 | Matches Dockerfile. |

## Lane stack (proposed, web4lane default)
- **Next.js 15 (App Router) + TypeScript + Tailwind + shadcn/ui** —
  per `~/.kimaki/projects/agentledev-saas50-nl/AGENTS.md` lane default
  (inferred from sibling sites). No override requested.
- **Bun** runtime, Vercel adapter.
- **No GSAP** for this build — landing page is utility-first with a
  few scroll reveals only. No scroll-pinned sections, no scrub.
  Strip from skill list.
- **Worker (Python)**: a separate service that runs the FastAPI
  `mcp_server.py` in a container. The Next.js route proxies
  generation requests to it. Defer worker-hosting decision to Ali —
  Vercel Functions cannot run a long-poll FastAPI process.
- **No database.** State lives in the worker's process memory
  (`TASKS` dict) and at muapi.ai upstream.

## Pipeline-as-code decisions
- The "pipeline" here is just the demo request/response loop, not a
  notebook. Three steps:
  1. Browser → `POST /api/demo/{tool}` on the Next.js server.
  2. Next.js route → `POST /mcp/tools/{name}/call` on the FastAPI
     worker (carries lane-shared `MUAPIAPP_API_KEY`).
  3. FastAPI worker → `POST https://api.muapi.ai/api/v1/{endpoint}`
     with the user-supplied input, returns `request_id`. Next.js
     route polls `/mcp/predictions/{id}` every 2s, streams progress
     to the browser via SSE.
- All upstream calls get a retry decorator (3 attempts, exponential
  backoff 1s/2s/4s). Source raises bare `Exception`; we wrap
  `httpx.TimeoutException` and `httpx.ConnectError` explicitly.
- Replace `requests` with `httpx` in the worker port so polling
  doesn't block the event loop. Use `httpx.AsyncClient` and
  `asyncio.sleep`.

## API surface (proposed)
- `POST /api/demo/image` — body: `{ prompt, model }`. Returns SSE
  stream: `queued` → `processing` → `completed` (with `outputUrl`) or
  `failed` (with `error`).
- `POST /api/demo/video` — same shape, but `model` is filtered to
  video models.
- `POST /api/demo/audio` — same shape, body adds `title`, `tags`,
  `instrumental: boolean`.
- `GET /api/catalog` — returns the 6–8 flagship models the landing
  page renders. Backed by a frozen `models.json` snapshot committed
  in `data/catalog.json`.
- `GET /api/health` — proxies to the worker's `/health`. Surfaces
  "worker up / down" badge in the footer.

## Infra notes
- Vercel project prefix per lane AGENTS.md: `agentledev-` → this site
  becomes `agentledev-muapi-mcp-server`.
- Vercel team: `agentle`. Switch with `vercel teams switch agentle`
  before any project op.
- Worker hosting (deferred): Railway or Fly.io are the cheapest
  options that support a long-running FastAPI process with a public
  URL. Vercel Functions cannot. Document the worker URL as
  `WORKER_URL` in the lane `.env`. In dev, run the worker locally
  with `python mcp_server.py` and tunnel via `kimaki tunnel`.
- Env vars required:
  - `MUAPIAPP_API_KEY` — lane-shared upstream key (server-only, never
    exposed to the browser)
  - `WORKER_URL` — public URL of the FastAPI worker
  - `PORT` — Next.js port (3000 default)
- Tunnel: `kimaki tunnel -- bun run dev` per lane AGENTS.md.

## Catalog / models.json
- The source repo ships no `models.json`. The NL build must:
  1. Commit a frozen snapshot in `data/catalog.json` containing
     the 6–8 flagship models the landing page renders.
  2. Ship a `scripts/fetch-catalog.py` that calls muapi's catalog
     endpoint and writes a fresh `models.json` to the worker
     filesystem. Run this once at worker build time, not on every
     request.
- Catalog surface on the NL page is intentionally narrower than
  muapi.ai's full list. Show 6–8, link to the full list at muapi.ai.

## Brand / domain
- Vercel subdomain: `agentledev-muapi-mcp-server.vercel.app`.
- Custom domain: defer to Ali. NL market domain not yet picked.
- Use `assets/logo-400.png` from the source repo as the
  `muapi` mark in the hero. Credit: "Powered by muapi.ai" in the
  footer.

## What this STACK.md does NOT cover
- Pricing, GTM, positioning — those live in the design brief / pitch
  deck, not in the build lane.
- Auth, payments, accounts — explicitly out of scope (see BRIEF.md
  "Out of scope"). The lane uses a single shared upstream key.
- Worker SLA / autoscaling — out of scope for v1. One worker, one
  container, restart on crash.
