import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const maxDuration = 300;

const UPSTREAM = process.env.MUAPI_BASE_URL ?? "https://api.muapi.ai/api/v1";

type Body = {
  prompt: string;
  model: string;
  title?: string;
  tags?: string[];
  instrumental?: boolean;
};

type GenerateResponse = {
  request_id: string;
  status: string;
  outputs?: string[];
};

async function submit(input: Record<string, unknown>): Promise<string> {
  const apiKey = process.env.MUAPIAPP_API_KEY;
  if (!apiKey) {
    throw new Error(
      "MUAPIAPP_API_KEY ontbreekt op de server. Zet hem in Vercel env vars."
    );
  }
  const res = await fetch(`${UPSTREAM}/suno`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": apiKey
    },
    body: JSON.stringify({
      prompt: input.prompt,
      model: input.model,
      title: input.title,
      tags: input.tags,
      instrumental: input.instrumental
    })
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`muapi.ai fout ${res.status}: ${text.slice(0, 200)}`);
  }
  const data = (await res.json()) as GenerateResponse;
  if (!data.request_id) {
    throw new Error(`Geen request_id in muapi.ai response`);
  }
  return data.request_id;
}

async function poll(requestId: string): Promise<string> {
  const apiKey = process.env.MUAPIAPP_API_KEY!;
  const resultUrl = `${UPSTREAM}/predictions/${requestId}/result`;
  const deadline = Date.now() + 180_000;
  while (Date.now() < deadline) {
    const res = await fetch(resultUrl, {
      headers: { "x-api-key": apiKey }
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Poll fout ${res.status}: ${text.slice(0, 200)}`);
    }
    const data = (await res.json()) as GenerateResponse;
    if (data.status === "completed" && data.outputs && data.outputs[0]) {
      return data.outputs[0];
    }
    if (data.status === "failed") {
      throw new Error(`Model gaf status=failed`);
    }
    await new Promise((r) => setTimeout(r, 2500));
  }
  throw new Error("Polling timeout na 3 min");
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Body;
    if (!body.prompt?.trim()) {
      return NextResponse.json(
        { ok: false, error: "Prompt is verplicht." },
        { status: 400 }
      );
    }
    if (!body.model) {
      return NextResponse.json(
        { ok: false, error: "Model is verplicht." },
        { status: 400 }
      );
    }
    const requestId = await submit({
      prompt: body.prompt,
      model: body.model,
      title: body.title,
      tags: body.tags,
      instrumental: body.instrumental
    });
    const url = await poll(requestId);
    return NextResponse.json({ ok: true, url, model: body.model });
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
