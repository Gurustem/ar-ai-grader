import { NextResponse } from "next/server";
import { getProviderName } from "@/lib/ai/provider";

export const dynamic = "force-dynamic";

export async function GET() {
  const provider = getProviderName();

  if (provider !== "ollama") {
    return NextResponse.json({
      provider,
      status: "skipped",
      message: `LLM_PROVIDER is "${provider}" — Ollama health check not applicable.`,
    });
  }

  const baseUrl =
    process.env.OLLAMA_BASE_URL ?? "http://127.0.0.1:11434/api";
  const tagsUrl = baseUrl.replace(/\/api\/?$/, "") + "/api/tags";

  try {
    const res = await fetch(tagsUrl, { signal: AbortSignal.timeout(5000) });
    if (!res.ok) {
      return NextResponse.json(
        {
          provider: "ollama",
          status: "error",
          message: `Ollama returned ${res.status}`,
          url: tagsUrl,
        },
        { status: 503 }
      );
    }

    const data = await res.json();
    const models: string[] =
      data.models?.map((m: { name: string }) => m.name) ?? [];

    const configured = process.env.OLLAMA_MODEL ?? "llama3.2:3b";
    const modelReady = models.some(
      (m) => m === configured || m.startsWith(configured.split(":")[0])
    );

    return NextResponse.json({
      provider: "ollama",
      status: modelReady ? "ok" : "no-model",
      url: tagsUrl,
      configuredModel: configured,
      availableModels: models,
      message: modelReady
        ? "Ollama is running and the configured model is available."
        : `Ollama is running but "${configured}" was not found. Run: ollama pull ${configured}`,
    });
  } catch {
    return NextResponse.json(
      {
        provider: "ollama",
        status: "offline",
        url: tagsUrl,
        message:
          "Cannot reach Ollama. Install from ollama.com, then run: ollama serve && ollama pull llama3.2:3b",
      },
      { status: 503 }
    );
  }
}
