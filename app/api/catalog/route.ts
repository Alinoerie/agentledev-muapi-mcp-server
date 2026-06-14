import { NextResponse } from "next/server";
import { CATALOG } from "@/data/catalog";

export const dynamic = "force-static";

export async function GET() {
  return NextResponse.json({ models: CATALOG });
}
