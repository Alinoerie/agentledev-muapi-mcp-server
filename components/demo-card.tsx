"use client";

import { useState } from "react";
import { modelsForFamily } from "@/data/catalog";

type Demo = "image" | "video" | "audio";

type Result =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "done"; url: string; model: string; demo: Demo }
  | { kind: "error"; message: string };

const PLACEHOLDERS: Record<Demo, string> = {
  image: "Een fotorealistisch bergmeer bij golden hour, mist boven het water",
  video: "Een robot die door een herfstbos loopt, 5 seconden cinematic",
  audio: "Lo-fi hip hop, 30 seconden, instrumentaal, dromerig"
};

export function DemoCard({ demo }: { demo: Demo }) {
  const models = modelsForFamily(demo);
  const [prompt, setPrompt] = useState(PLACEHOLDERS[demo]);
  const [model, setModel] = useState(models[0]?.id ?? "");
  const [title, setTitle] = useState("Bergmeer vibes");
  const [tags, setTags] = useState("lo-fi, chill, dreamy");
  const [instrumental, setInstrumental] = useState(true);
  const [result, setResult] = useState<Result>({ kind: "idle" });

  async function run() {
    setResult({ kind: "loading" });
    try {
      const body =
        demo === "image"
          ? { prompt, model }
          : demo === "video"
            ? { prompt, model }
            : {
                prompt,
                model,
                title,
                tags: tags
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean),
                instrumental
              };
      const res = await fetch(`/api/demo/${demo}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body)
      });
      const data = (await res.json()) as
        | { ok: true; url: string; model: string }
        | { ok: false; error: string };
      if (!data.ok) {
        setResult({ kind: "error", message: data.error });
        return;
      }
      setResult({ kind: "done", url: data.url, model: data.model, demo });
    } catch (e) {
      setResult({
        kind: "error",
        message: e instanceof Error ? e.message : String(e)
      });
    }
  }

  return (
    <div className="card flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-300">
          {demo === "image"
            ? "Beeld"
            : demo === "video"
              ? "Video"
              : "Audio"}
        </h3>
        <span className="chip">muapi_{demo}_generate</span>
      </div>
      <div>
        <label className="label">Prompt</label>
        <textarea
          className="input min-h-[88px] resize-y"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
      </div>
      {demo === "audio" && (
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label">Titel</label>
            <input
              className="input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div>
            <label className="label">Tags (komma-gescheiden)</label>
            <input
              className="input"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
            />
          </div>
          <label className="col-span-2 flex items-center gap-2 text-sm text-ink-300">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-ink-700 bg-ink-900"
              checked={instrumental}
              onChange={(e) => setInstrumental(e.target.checked)}
            />
            Instrumentaal (geen zang)
          </label>
        </div>
      )}
      <div>
        <label className="label">Model</label>
        <select
          className="input"
          value={model}
          onChange={(e) => setModel(e.target.value)}
        >
          {models.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name} — {m.tagline}
            </option>
          ))}
        </select>
      </div>
      <button
        className="btn-primary w-full"
        onClick={run}
        disabled={result.kind === "loading" || !prompt.trim()}
      >
        {result.kind === "loading" ? "Bezig met genereren…" : "Genereer"}
      </button>
      {result.kind === "error" && (
        <div className="rounded-lg border border-red-900/60 bg-red-950/30 px-3 py-2 text-xs text-red-200">
          {result.message}
        </div>
      )}
      {result.kind === "done" && (
        <div className="rounded-lg border border-ink-800 bg-ink-950/60 p-3">
          <ResultPreview url={result.url} demo={result.demo} />
          <a
            href={result.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block break-all text-xs text-accent-400 hover:text-accent-300"
          >
            {result.url}
          </a>
        </div>
      )}
    </div>
  );
}

function ResultPreview({ url, demo }: { url: string; demo: Demo }) {
  if (demo === "image") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={url}
        alt="generated"
        className="w-full rounded-md border border-ink-800"
      />
    );
  }
  if (demo === "video") {
    return (
      <video
        src={url}
        controls
        className="w-full rounded-md border border-ink-800"
      />
    );
  }
  return (
    <audio src={url} controls className="w-full" />
  );
}
