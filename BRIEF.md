---
project: muapi-mcp-server
slug: muapi-mcp-server
source_repo: github.com/SamurAIGPT/muapi-mcp-server
license: MIT
language: python
runtime: python3.11
framework: fastapi + uvicorn + requests + pydantic
lane: web4lane
status: brief
batch: 2/6
position: muapi-mcp-server
---

# MuAPI MCP Server — Brief

## What it is
Self-hostable MCP (Model Context Protocol) server that exposes the
[muapi.ai](https://muapi.ai) generative-AI platform — 100+ models across
image, video, audio, enhance, and edit — as MCP tools callable from
Claude Code, Cursor, Windsurf, Claude Desktop, and any other
MCP-compatible client.

A hosted instance lives at `https://api.muapi.ai/mcp`; this repo is the
Python reference implementation (`mcp_server.py`, FastAPI, ~476 lines)
plus a Dockerfile and Smithery manifest. The repo has no `package.json`
and no `requirements.txt` — deps are `fastapi uvicorn requests pydantic`.

## What it does
- Single FastAPI app with `/health`, `/mcp/tools`, `/mcp/resources`,
  `/mcp/run`, `/mcp/tools/{name}/call`, `/mcp/predictions/{id}` and an
  SSE stream endpoint at `/mcp/predictions/{id}/stream`.
- On startup, loads `models.json` (path configurable via `MODELS_JSON`
  env) and registers every model as an MCP tool — the catalog is data,
  not code. Adding a model = appending to `models.json`.
- Submits generation jobs to `https://api.muapi.ai/api/v1/{endpoint}`,
  gets back a `request_id`, then polls `/predictions/{id}/result` every
  0.5s (max 150s) until `completed` or `failed`. Outputs are returned
  as a list of CDN URLs.
- Background-tasks variant: `/mcp/run` and `/mcp/tools/{name}/call`
  queue a job, return `request_id` immediately, and let the client poll
  or stream.
- Optional webhook callback via `callback_url` field on `/mcp/run`.
- Cursor-specific: `/cursor/capabilities` advertises generate + async +
  streaming to the Cursor MCP client.
- Auth: `Authorization: Bearer <key>` (hosted convention) or
  `x-api-key: <key>` (self-hosted convention). The env var
  `MUAPIAPP_API_KEY` is the fallback when no header is sent.

## Who it's for
- **End users (creators / devs):** anyone using Claude / Cursor /
  Windsurf who wants to generate images, video, music, or do
  enhancement / face-swap / lip-sync from inside their AI assistant,
  without leaving the chat. "Bring my own model zoo" via muapi.ai
  credits, pay-per-generation.
- **Developers / tinkerers:** the FastAPI server is short enough to
  self-host, swap out the upstream URL, or wrap their own model zoo
  behind the same MCP tool surface.

## Conversion event
This is a developer-tooling deliverable, not a SaaS with signups.
"Conversion" in the NL sense = a landing page that explains what
muapi MCP does, shows the install commands (hosted one-liner for each
client + self-hosted path), and links to a real demo where the user
can paste a prompt and watch an image / video / audio generation
land in their browser via the same `/mcp/tools/.../call` endpoint
proxied through a Next.js route.

## Out of scope (do not invent)
- No native model training, fine-tuning, or LoRA management. muapi.ai
  is the upstream; we are a thin MCP wrapper + landing page.
- No multi-tenant billing inside the NL site. Credits are managed at
  muapi.ai/dashboard. The NL page should never ask for a credit card.
- No "compare all 100 models" mega-table. The catalog is dynamic; a
  static table is a maintenance trap. Show 6–8 flagship models, link
  to the live catalog.
- No video editing suite. Lip-sync and clipping are passthrough calls
  to muapi's edit endpoints, not a full editor UI.
- No "build your own model" workflow.
- No "AI agent marketplace" framing. muapi is a model gateway, not an
  agent platform. Don't drift the positioning.

## Tech stack (locked by source)
- Python 3.11
- `fastapi` (HTTP framework + auto Swagger at `/docs`)
- `uvicorn` (ASGI server)
- `pydantic` (request models)
- `requests` (sync HTTP client to muapi.ai)
- No DB, no auth library, no Redis, no Celery. State is an in-memory
  `TASKS: Dict[str, Dict]` — single-process only.
- `models.json` is the model catalog (not in this repo, must be
  generated / pulled from muapi.ai).
- `Dockerfile` (python:3.11-slim, single-file copy, `pip install
  fastapi uvicorn requests pydantic`).

## Determinism gaps to flag
- The source has NO `models.json` in the repo and no documented way to
  generate one. The MCP server falls back to `MODELS = []` if the file
  is missing, so `/mcp/tools` returns an empty list. The NL build must
  either (a) ship a frozen snapshot catalog, or (b) build a small
  catalog-fetch script that hits muapi's catalog endpoint and writes
  `models.json` to the worker's filesystem. Pick one and document.
- `TASKS` dict lives in-process; restarts lose job history. Fine for
  the hosted path (muapi.ai keeps the job), bad for self-hosted polling
  after a server bounce. The NL build should call out this caveat in
  the docs section.
- `poll_result` uses a hard 150s ceiling (`max_polls=300` × 0.5s). Some
  video generations on Veo3 or Kling-master take longer. The upstream
  `request_id` is still valid after our server forgets it; the NL page
  must tell power users to use the hosted server for long jobs.
- No `requirements.txt`. The Dockerfile is the only place deps are
  pinned. Lane must add a `requirements.txt` for the worker.
- Two different env-var names exist across the README and the code:
  README says `MUAPIAPP_API_KEY`, but the JSON example uses
  `MUAPI_API_KEY` in the `mcp.json` Bearer header. Use the code's
  `MUAPIAPP_API_KEY` for the env var, and `Authorization: Bearer …`
  for the hosted client header.
- README says license is "ISC", `LICENSE` file is MIT. Trust the
  `LICENSE` file (MIT). README is wrong.
- `MuApiClient.submit_task` raises a bare `Exception` on a non-200
  response. The MCP layer never catches `requests.exceptions.Timeout`
  or `requests.exceptions.ConnectionError` — a network blip kills the
  background task. Lane should add a retry decorator in the worker
  port, not the source file.

## Catalog note
The README claims 100+ models. The LAUNCHGUIDE and mcp_server source
expose 19 named MCP tools (`muapi_image_generate`, `muapi_video_generate`,
`muapi_audio_create`, `muapi_enhance_upscale`, etc.) — those are the
canonical NL-port surfaces. The "100+ models" claim refers to
underlying model variants (flux-dev, flux-schnell, gpt4o, midjourney,
veo3, kling-master, suno, …) selected by the `model` argument inside
each tool. Surface the 19 tools, mention model variants as chips.
