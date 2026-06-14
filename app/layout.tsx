import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://agentledev-muapi-mcp-server.vercel.app"),
  title: {
    default: "muapi MCP Server — 100+ AI modellen vanuit Claude of Cursor",
    template: "%s | muapi MCP"
  },
  description:
    "Genereer beelden, video en audio vanuit je AI assistent. 19 MCP tools, 100+ modellen (FLUX, Midjourney, Veo3, Kling, Suno). Eén commando, geen installatie.",
  openGraph: {
    type: "website",
    title: "muapi MCP Server",
    description:
      "100+ AI modellen, direct vanuit Claude of Cursor. Eén commando, geen installatie.",
    siteName: "muapi MCP"
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml", sizes: "any" }]
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl" className="dark">
      <body className="min-h-screen bg-ink-950 text-ink-100 antialiased">
        <div className="relative isolate min-h-screen">
          <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px] overflow-hidden">
            <div className="absolute inset-0 h-grid opacity-50" />
            <div className="absolute inset-0 bg-grid-fade" />
          </div>
          {children}
        </div>
      </body>
    </html>
  );
}
