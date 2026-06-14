import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { InstallTabs } from "@/components/install-tabs";
import { DemoCard } from "@/components/demo-card";
import { FLAGSHIP } from "@/data/catalog";

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main className="mx-auto max-w-6xl px-6">
        {/* HERO */}
        <section className="pt-20 pb-16 md:pt-28 md:pb-24">
          <div className="max-w-3xl">
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <span className="chip">MCP</span>
              <span className="chip">100+ modellen</span>
              <span className="chip">Pay-per-generation</span>
              <span className="chip">Open source (MIT)</span>
            </div>
            <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight text-ink-50 md:text-6xl">
              Genereer beelden, video en audio vanuit{" "}
              <span className="bg-gradient-to-r from-accent-300 to-accent-600 bg-clip-text text-transparent">
                Claude of Cursor
              </span>{" "}
              — met 100+ AI modellen.
            </h1>
            <p className="mt-6 text-lg text-ink-300 md:text-xl">
              Eén commando, geen installatie. De muapi MCP server geeft je
              AI assistent directe toegang tot FLUX, Midjourney, Veo 3,
              Kling, Suno, en nog 90+ modellen. Via{" "}
              <a
                href="https://muapi.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-400 hover:text-accent-300"
              >
                muapi.ai
              </a>
              .
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#install" className="btn-primary">
                Installeer in 30 seconden
              </a>
              <a href="#demos" className="btn-ghost">
                Probeer de demo
              </a>
            </div>
          </div>
        </section>

        {/* INSTALL */}
        <section id="install" className="border-t border-ink-800/60 py-16">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight text-ink-50 md:text-3xl">
              1. Voeg toe aan je MCP client
            </h2>
            <p className="mt-2 text-ink-300">
              Kies je client, kopieer de config, plak hem in je settings.
              Klaar.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <InstallTabs />
            <div className="card flex flex-col gap-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-300">
                Wat krijg je?
              </h3>
              <ul className="space-y-3 text-sm text-ink-200">
                <li className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400" />
                  <span>
                    <strong className="text-ink-50">19 MCP tools</strong> voor
                    image, video, audio, enhance en edit
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400" />
                  <span>
                    <strong className="text-ink-50">100+ modellen</strong>{" "}
                    (FLUX, Midjourney, Veo 3, Kling, Suno, …)
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400" />
                  <span>
                    <strong className="text-ink-50">Async polling</strong> met
                    automatische streaming van resultaten
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400" />
                  <span>
                    <strong className="text-ink-50">Account & keys</strong>:
                    balance, top-up, key management
                  </span>
                </li>
              </ul>
              <div className="mt-auto rounded-lg border border-ink-800 bg-ink-950/60 p-3 text-xs text-ink-400">
                <strong className="text-ink-200">Credits</strong> beheer je bij{" "}
                <a
                  href="https://muapi.ai/dashboard"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-400 hover:text-accent-300"
                >
                  muapi.ai/dashboard
                </a>
                . Geen abonnement. Pay per generation.
              </div>
            </div>
          </div>
        </section>

        {/* DEMOS */}
        <section id="demos" className="border-t border-ink-800/60 py-16">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight text-ink-50 md:text-3xl">
              2. Probeer de drie vlaggenschepen
            </h2>
            <p className="mt-2 text-ink-300">
              Live demo&apos;s via dezelfde MCP tools die je in je assistent
              krijgt. Resultaat streamt terug zodra het model klaar is.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <DemoCard demo="image" />
            <DemoCard demo="video" />
            <DemoCard demo="audio" />
          </div>
          <p className="mt-4 text-xs text-ink-500">
            Demo draait op een lane-shared{" "}
            <code className="rounded bg-ink-900 px-1 py-0.5 text-ink-300">
              MUAPIAPP_API_KEY
            </code>
            . Je eigen key gebruik je direct in je MCP client.
          </p>
        </section>

        {/* CATALOG */}
        <section id="catalog" className="border-t border-ink-800/60 py-16">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-semibold tracking-tight text-ink-50 md:text-3xl">
                3. Kies je model
              </h2>
              <p className="mt-2 text-ink-300">
                8 vlaggenschepen hieronder. De volledige 100+ catalogus vind je
                op{" "}
                <a
                  href="https://muapi.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-400 hover:text-accent-300"
                >
                  muapi.ai
                </a>
                .
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FLAGSHIP.map((m) => (
              <div key={m.id} className="card flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-base font-semibold text-ink-50">
                    {m.name}
                  </span>
                  <span className="chip text-[10px]">{m.cost} cr</span>
                </div>
                <div className="text-xs text-ink-500">{m.tool}</div>
                <p className="text-sm text-ink-300">{m.tagline}</p>
              </div>
            ))}
          </div>
        </section>

        {/* HOW */}
        <section className="border-t border-ink-800/60 py-16">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight text-ink-50 md:text-3xl">
              Hoe werkt het?
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Vraag het in je assistent",
                body: '“Genereer een portret in Midjourney stijl” — je assistent herkent de tool en stuurt het naar de MCP server.'
              },
              {
                step: "02",
                title: "MCP server polt muapi.ai",
                body: "De muapi MCP server stuurt je prompt + modelkeuze naar api.muapi.ai, krijgt een request_id terug en polt tot het model klaar is."
              },
              {
                step: "03",
                title: "Output stroomt terug",
                body: "De gegenereerde afbeelding, video of audio verschijnt direct in je chat. Geen download-stappen, geen copy-paste."
              }
            ].map((s) => (
              <div key={s.step} className="card">
                <div className="font-mono text-xs text-accent-400">{s.step}</div>
                <div className="mt-2 text-base font-semibold text-ink-50">
                  {s.title}
                </div>
                <p className="mt-2 text-sm text-ink-300">{s.body}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
