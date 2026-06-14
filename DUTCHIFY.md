# DUTCHIFY — muapi-mcp-server NL deltas

Source-of-truth deltas that the NL build lane must apply to
`muapi-mcp-server`. Anything not listed here: keep the EN/original
wording, component, or behavior. This file is a **deltas checklist**,
not a localization dump.

## Brand & voice
- [ ] No 1:1 translation of "MCP" or "Model Context Protocol" — keep
      as `MCP` (NL dev audience uses the EN acronym; "Model Context
      Protocol" stays EN on first mention, then "MCP").
- [ ] Tool names (`muapi_image_generate`, `muapi_video_generate`,
      `muapi_audio_create`, etc.) stay EN verbatim. They are MCP tool
      IDs, copy-pasted into `claude mcp add` commands.
- [ ] Model names (`flux-dev`, `kling-master`, `veo3`, `suno`,
      `gpt4o`, `midjourney`) stay EN verbatim. Same reason.
- [ ] No "Wij" / "Onze" corporate voice. Use direct "je" / "jij" like
      a Dutch dev talking to a Dutch dev.
- [ ] "muapi.ai" is the brand name. Do NOT translate or transliterate.

## Copy fixes vs source README
- [ ] Drop the "Install via Smithery" block from the README-port. The
      Smithery install path is the source-author's distribution
      choice; the NL page uses the hosted `https://api.muapi.ai/mcp`
      URL directly via `claude mcp add --transport http`.
- [ ] Drop the three shields (`muapi-platform`, `MCP-compatible`,
      `smithery-badge`). Replace with one custom link block:
      "muapi.ai · MCP · Smithery".
- [ ] Drop the "Self-Hosted Setup" five-step `git clone / pip install
      / export KEY / python mcp_server.py` walkthrough. The NL page is
      about the hosted server. Self-host belongs in a `/docs/self-host`
      sub-page, not the hero.
- [ ] Drop the "API Reference" endpoint table verbatim. Replace with a
      short note: "Volledige REST API referentie op
      [api.muapi.ai/docs](https://api.muapi.ai/docs). Onze MCP server
      gebruikt dezelfde endpoints onder de motorkap."
- [ ] Drop the four outbound links at the bottom
      (muapi.ai / API Docs / muapi CLI / Dashboard). The NL page has
      its own nav. Keep only "Dashboard" as a CTA.
- [ ] Drop the "Usage Examples" prompt list (`"Generate a photorealistic
      mountain lake at golden hour using flux-dev"` etc.) as a
      copy-paste block. Convert each into a one-line "Try this" CTA
      button that pre-fills the demo form on the page.
- [ ] Drop "How Async Generation Works" JSON sample block from the
      hero. Move to a `/docs/async` sub-page or the demo UI itself
      (which already streams the polling cycle).
- [ ] License badge conflict: README says ISC, `LICENSE` file is MIT.
      Use MIT, copyright `Copyright (c) 2025 SamurAIGPT`. Put in
      `/about` or footer.

## Copy / positioning deltas (NL market)
- [ ] Lead with the "no install" angle. Hosted `https://api.muapi.ai/mcp`
      + one command = the only setup story. Self-host is a footnote.
- [ ] Frame the 19 tools as "19 tools, 100+ modellen" — not "100+
      tools". The MCP tool surface is what the user sees; the model
      count is the depth behind each tool.
- [ ] Show 3 flagship demos on the hero, not 12. Pick: image
      (`flux-dev`), video (`kling-master` or `veo3`), audio (`suno`).
      Each demo is a one-input form + output panel.
- [ ] "Pay-per-generation" stays the pricing model. No subscription
      framing. Credits bought at muapi.ai/dashboard, NOT on the NL
      page.
- [ ] NL page must NOT compete with muapi.ai for credit sales. CTA on
      every page: "Koop credits bij muapi.ai" → outbound link.
- [ ] Mention that the MCP server is open source (MIT) and that the NL
      page itself is a thin marketing wrapper. Developers trust open
      source; NL market dev audience will check the license.

## Code / config changes (must land)
- [ ] Add a `requirements.txt` with pinned versions: `fastapi`,
      `uvicorn[standard]`, `requests`, `pydantic`. The source has
      none.
- [ ] Add a `requirements-dev.txt` (or `pyproject.toml`) for the NL
      worker that runs the demo pipeline. Include `python-dotenv`
      for local `.env` loading.
- [ ] Add an `.env.example` listing:
      - `MUAPIAPP_API_KEY` (the server's upstream key — lane default
        uses a lane-shared key in dev, never committed)
      - `PORT` (default 8000)
      - `MODELS_JSON` (default `models.json`)
- [ ] The source `mcp_server.py` polls the upstream sync via
      `requests.get` inside `time.sleep`. The NL worker should swap
      that for `httpx.AsyncClient` + `asyncio.sleep` so the demo UI
      can stream progress without blocking the FastAPI event loop.
      Document as a deliberate NL deviation in STACK.md.
- [ ] Wrap upstream calls in a retry decorator (3 attempts, exponential
      backoff) — source's bare `Exception` masks `Timeout` /
      `ConnectionError`.
- [ ] The source has no `models.json` in the repo. NL build must
      either (a) commit a frozen snapshot, or (b) add a `make
      catalog` script that calls muapi's catalog endpoint. Pick (a)
      for the landing-page build (deterministic) and (b) for the
      self-hosted doc (up-to-date).
- [ ] Don't import `from enum import Enum` — the source imports it
      but never uses it. Drop on the NL port. Dead import.

## UI surface (FastAPI service → Next.js page)
- [ ] Hero: H1 = "Genereer beelden, video en audio vanuit Claude of
      Cursor — met 100+ AI modellen." Sub = one-line setup:
      "Eén commando, geen installatie."
- [ ] Install snippet block: 4 tabs, one per client
      (Claude Code / Cursor / Windsurf / Claude Desktop). Each tab
      shows the exact JSON or `claude mcp add` one-liner with
      `<YOUR_MUAPI_KEY>` highlighted as a placeholder to replace.
- [ ] Demo grid: 3 demo cards (image, video, audio). Each card has
      a text input, a model dropdown (filtered to the relevant
      family), and a "Genereer" button. The Next.js route proxies
      to the FastAPI worker via `POST /mcp/tools/{name}/call`,
      polls `/mcp/predictions/{id}` every 2s, and renders the
      output URL when `status === "completed"`.
- [ ] Catalog section: 6–8 flagship models as cards with a 1-line
      description each. Link to muapi.ai for the full 100+ list.
      Do NOT mirror the full catalog.
- [ ] Account / billing section: NOT on this page. "Credits beheer je
      op [muapi.ai/dashboard](https://muapi.ai/dashboard). Single
      outbound button.
- [ ] Docs sub-page (`/docs`):
      - Hosted vs self-host comparison
      - Async / polling explained
      - All 19 tools as a reference table
      - Common errors (401, polling timeout, empty catalog)
- [ ] `/about` page: project license (MIT), source-repo link,
      `Copyright (c) 2025 SamurAIGPT` notice.

## Out of scope for NL
- No auth on the NL page. The page is public marketing + a demo
  that uses a single lane-shared `MUAPIAPP_API_KEY` on the server
  side. End users do not bring their own key on the demo.
- No "buy credits" button. muapi.ai handles billing.
- No rate limiting on the demo lane. If abuse becomes a problem, add
  per-IP throttling later — not in v1.
- No multi-tenant. The demo worker is a single lane-shared key.
- No agentic / LangChain / AutoGen integration beyond MCP. MCP is
  the only contract.

## Compliance / legal
- [ ] MIT notice from `LICENSE` must appear in `/about` or footer.
      Copyright: `Copyright (c) 2025 SamurAIGPT`.
- [ ] Source-repo link to `github.com/SamurAIGPT/muapi-mcp-server` on
      the `/about` page.
- [ ] Outbound links to muapi.ai marked as such (not framed as our
      product). "Powered by muapi.ai" in the footer is required.
- [ ] No scraping / mirroring of muapi.ai's docs. Link to the source.
