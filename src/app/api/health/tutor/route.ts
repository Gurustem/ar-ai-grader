import { NextResponse } from "next/server";
import { getProviderName, validateProviderConfig } from "@/lib/ai/provider";

export const dynamic = "force-dynamic";

export async function GET() {
  const provider = getProviderName();
  const config = validateProviderConfig();

  if (!config.ok) {
    return NextResponse.json(
      {
        provider,
        status: "misconfigured",
        message: config.error,
      },
      { status: 503 }
    );
  }

  if (provider === "groq") {
    return NextResponse.json({
      provider: "groq",
      status: "ok",
      model: process.env.GROQ_MODEL ?? "llama-3.1-8b-instant",
      message:
        "Groq cloud tutor configured. Fast responses — ideal for Vercel deployment.",
    });
  }

  // Delegate to Ollama check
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
      configuredModel: configured,
      message: modelReady
        ? "Local Ollama tutor ready."
        : `Run: ollama pull ${configured}`,
    });
  } catch {
    return NextResponse.json(
      {
        provider: "ollama",
        status: "offline",
        message: "Ollama not reachable. For Vercel, set LLM_PROVIDER=groq.",
      },
      { status: 503 }
    );
  }
}
