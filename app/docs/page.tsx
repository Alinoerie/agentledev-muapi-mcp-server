import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import Link from "next/link";

export const metadata = {
  title: "Documentatie"
};

const TOOLS = [
  { name: "search_models", desc: "Zoek door de volledige 100+ modelcatalogus." },
  { name: "muapi_image_generate", desc: "Genereer beelden uit tekst (FLUX, Midjourney, GPT-4o, …)." },
  { name: "muapi_image_edit", desc: "Bewerk of transformeer een bestaand beeld." },
  { name: "muapi_video_generate", desc: "Genereer video uit tekst (Veo 3, Kling, Wan, …)." },
  { name: "muapi_video_from_image", desc: "Animeer een afbeelding tot video." },
  { name: "muapi_audio_create", desc: "Maak originele muziek met Suno." },
  { name: "muapi_audio_from_text", desc: "Genereer soundeffects met MMAudio." },
  { name: "muapi_enhance_upscale", desc: "AI super-resolutie upscaling." },
  { name: "muapi_enhance_bg_remove", desc: "Verwijder achtergrond." },
  { name: "muapi_enhance_face_swap", desc: "Face swap in beeld of video." },
  { name: "muapi_enhance_ghibli", desc: "Studio Ghibli stijltransfer." },
  { name: "muapi_edit_lipsync", desc: "Lip sync audio naar video." },
  { name: "muapi_edit_clipping", desc: "Extraheer highlight-clips uit lange video." },
  { name: "muapi_predict_result", desc: "Polt een async generation job op." },
  { name: "muapi_account_balance", desc: "Check je credit-saldo." },
  { name: "muapi_account_topup", desc: "Stripe-checkout om credits bij te kopen." },
  { name: "muapi_keys_list", desc: "Lijst je API keys." },
  { name: "muapi_keys_create", desc: "Maak een nieuwe API key aan." },
  { name: "muapi_keys_delete", desc: "Verwijder een API key." }
];

export default function DocsPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="text-3xl font-semibold tracking-tight text-ink-50 md:text-4xl">
          Documentatie
        </h1>
        <p className="mt-3 text-ink-300">
          De muapi MCP server is een dunne laag over de{" "}
          <a
            href="https://api.muapi.ai/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-400 hover:text-accent-300"
          >
            muapi.ai REST API
          </a>
          . De volledige REST-referentie staat daar.
        </p>

        <section className="mt-12">
          <h2 className="text-xl font-semibold text-ink-50">19 tools</h2>
          <p className="mt-2 text-sm text-ink-300">
            Dit zijn de tools die je assistent tot zijn beschikking krijgt
            zodra de MCP server is aangesloten.
          </p>
          <div className="mt-6 overflow-hidden rounded-xl border border-ink-800">
            <table className="w-full text-left text-sm">
              <thead className="bg-ink-900/60 text-xs uppercase tracking-wider text-ink-400">
                <tr>
                  <th className="px-4 py-3 font-medium">Tool</th>
                  <th className="px-4 py-3 font-medium">Beschrijving</th>
                </tr>
              </thead>
              <tbody>
                {TOOLS.map((t) => (
                  <tr
                    key={t.name}
                    className="border-t border-ink-800/60 text-ink-200"
                  >
                    <td className="px-4 py-3 font-mono text-xs text-accent-400">
                      {t.name}
                    </td>
                    <td className="px-4 py-3">{t.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-semibold text-ink-50">
            Async & polling
          </h2>
          <p className="mt-2 text-sm text-ink-300">
            De meeste generation tools geven direct een{" "}
            <code className="rounded bg-ink-900 px-1 py-0.5 text-ink-200">
              request_id
            </code>{" "}
            terug. Je assistent polt automatisch via{" "}
            <code className="rounded bg-ink-900 px-1 py-0.5 text-ink-200">
              muapi_predict_result
            </code>{" "}
            tot het klaar is.
          </p>
          <pre className="mt-4 overflow-x-auto rounded-xl border border-ink-800 bg-ink-950/60 p-4 text-[13px] leading-relaxed text-ink-100">
{`# Initiate
{ "request_id": "abc123", "status": "processing" }

# Polled result
{
  "request_id": "abc123",
  "status": "completed",
  "outputs": ["https://cdn.muapi.ai/..."]
}`}
          </pre>
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-semibold text-ink-50">
            Self-host
          </h2>
          <p className="mt-2 text-sm text-ink-300">
            Liever zelf hosten? De server is een FastAPI-app met één
            dependency-bestand. Repo + Docker image staan in de{" "}
            <a
              href="https://github.com/SamurAIGPT/muapi-mcp-server"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-400 hover:text-accent-300"
            >
              GitHub repo
            </a>
            .
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-ink-300">
            <li>Zet <code className="rounded bg-ink-900 px-1 py-0.5 text-ink-200">MUAPIAPP_API_KEY</code> in je env</li>
            <li>Run <code className="rounded bg-ink-900 px-1 py-0.5 text-ink-200">python mcp_server.py</code> of <code className="rounded bg-ink-900 px-1 py-0.5 text-ink-200">docker build</code></li>
            <li>Configureer je MCP client op <code className="rounded bg-ink-900 px-1 py-0.5 text-ink-200">http://localhost:8000</code></li>
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-semibold text-ink-50">
            Veelvoorkomende fouten
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-ink-300">
            <li>
              <strong className="text-ink-100">401 Unauthorized</strong> — API
              key ontbreekt of is ongeldig. Check{" "}
              <code className="rounded bg-ink-900 px-1 py-0.5 text-ink-200">
                muapi.ai/dashboard/keys
              </code>
              .
            </li>
            <li>
              <strong className="text-ink-100">Polling timeout</strong> — Bij
              zware video jobs (Veo 3, Kling master) kan 150s tekort zijn.
              Gebruik de hosted server voor lange jobs, of haal het resultaat
              later op met <code className="rounded bg-ink-900 px-1 py-0.5 text-ink-200">muapi_predict_result</code>.
            </li>
            <li>
              <strong className="text-ink-100">Lege catalogus</strong> — De
              self-hosted server laadt modellen uit{" "}
              <code className="rounded bg-ink-900 px-1 py-0.5 text-ink-200">
                models.json
              </code>
              . Genereer die met{" "}
              <code className="rounded bg-ink-900 px-1 py-0.5 text-ink-200">
                scripts/fetch-catalog.py
              </code>
              .
            </li>
          </ul>
        </section>

        <div className="mt-16">
          <Link href="/" className="text-sm text-accent-400 hover:text-accent-300">
            ← Terug naar home
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
