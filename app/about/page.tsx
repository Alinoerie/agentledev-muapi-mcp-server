import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import Link from "next/link";

export const metadata = {
  title: "Over"
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-3xl font-semibold tracking-tight text-ink-50 md:text-4xl">
          Over deze site
        </h1>

        <section className="mt-8 space-y-4 text-ink-300">
          <p>
            Dit is een onafhankelijke landings- en demo-pagina voor de{" "}
            <a
              href="https://github.com/SamurAIGPT/muapi-mcp-server"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-400 hover:text-accent-300"
            >
              muapi MCP server
            </a>
            , een open-source tool die generatieve AI modellen
            beschikbaar maakt via het Model Context Protocol.
          </p>
          <p>
            Het muapi.ai platform zelf is gemaakt door het muapi-team. Deze
            pagina&apos;s zijn een dunne marketing-laag erbovenop, gebouwd
            door Alisionary&apos;s agent-systeem.
          </p>
        </section>

        <section className="mt-12 rounded-2xl border border-ink-800 bg-ink-900/60 p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-300">
            Licentie
          </h2>
          <p className="mt-3 text-sm text-ink-200">
            De MCP server valt onder de{" "}
            <strong className="text-ink-50">MIT License</strong>.
          </p>
          <pre className="mt-4 overflow-x-auto rounded-lg border border-ink-800 bg-ink-950/60 p-3 text-[12px] leading-relaxed text-ink-300">
{`MIT License

Copyright (c) 2025 SamurAIGPT

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`}
          </pre>
        </section>

        <section className="mt-12">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-300">
            Bronvermeldingen
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-ink-300">
            <li>
              <a
                href="https://muapi.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-400 hover:text-accent-300"
              >
                muapi.ai
              </a>{" "}
              — het platform waar de modellen draaien
            </li>
            <li>
              <a
                href="https://github.com/SamurAIGPT/muapi-mcp-server"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-400 hover:text-accent-300"
              >
                github.com/SamurAIGPT/muapi-mcp-server
              </a>{" "}
              — de MCP server (deze site is een NL-marketing wrapper)
            </li>
            <li>
              <a
                href="https://api.muapi.ai/docs"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-400 hover:text-accent-300"
              >
                api.muapi.ai/docs
              </a>{" "}
              — volledige REST API referentie
            </li>
            <li>
              <a
                href="https://modelcontextprotocol.io"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-400 hover:text-accent-300"
              >
                modelcontextprotocol.io
              </a>{" "}
              — wat MCP is en waarom het bestaat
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
