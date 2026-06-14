import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-ink-800/80 bg-ink-950/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent-400 to-accent-700 font-bold text-ink-950">
            μ
          </span>
          <span className="text-sm font-semibold tracking-tight text-ink-100">
            muapi <span className="text-ink-400">MCP</span>
          </span>
        </Link>
        <nav className="hidden gap-6 text-sm text-ink-300 md:flex">
          <Link href="#demos" className="hover:text-ink-100">
            Demo
          </Link>
          <Link href="#install" className="hover:text-ink-100">
            Installatie
          </Link>
          <Link href="#catalog" className="hover:text-ink-100">
            Modellen
          </Link>
          <Link href="/docs" className="hover:text-ink-100">
            Docs
          </Link>
          <Link href="/about" className="hover:text-ink-100">
            Over
          </Link>
        </nav>
        <a
          href="https://muapi.ai/dashboard/keys"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          Haal je API key
        </a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-ink-800/80 bg-ink-950/60">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-3 px-6 py-8 text-sm text-ink-400 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="text-ink-200">Powered by muapi.ai</div>
          <div className="text-xs text-ink-500">
            Open source (MIT). Dit is een marketing- en demo-site, niet het
            muapi.ai platform zelf.
          </div>
        </div>
        <div className="flex flex-wrap gap-4 text-xs">
          <a
            href="https://github.com/SamurAIGPT/muapi-mcp-server"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink-200"
          >
            Source (MIT)
          </a>
          <a
            href="https://muapi.ai/dashboard"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink-200"
          >
            muapi.ai dashboard
          </a>
          <a
            href="https://api.muapi.ai/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink-200"
          >
            API referentie
          </a>
          <Link href="/about" className="hover:text-ink-200">
            Over
          </Link>
        </div>
      </div>
    </footer>
  );
}
