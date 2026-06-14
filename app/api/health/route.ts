import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const hasKey = Boolean(process.env.MUAPIAPP_API_KEY);
  return NextResponse.json({
    status: hasKey ? "ok" : "no-api-key",
    has_muapi_key: hasKey,
    models_in_catalog: 19
  });
}
