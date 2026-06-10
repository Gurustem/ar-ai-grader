import { NextResponse } from "next/server";
import { getProviderName } from "@/lib/ai/provider";
import { warmupOllamaModel } from "@/lib/ai/ollamaConfig";

export const maxDuration = 300;
export const dynamic = "force-dynamic";

export async function POST() {
  if (getProviderName() !== "ollama") {
    return NextResponse.json({
      ok: true,
      skipped: true,
      message: "Warmup not needed for cloud provider.",
    });
  }

  const result = await warmupOllamaModel();
  return NextResponse.json(result, { status: result.ok ? 200 : 503 });
}
