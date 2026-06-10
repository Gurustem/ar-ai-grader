export function getOllamaBaseHost(): string {
  const base =
    process.env.OLLAMA_BASE_URL ?? "http://127.0.0.1:11434/api";
  return base.replace(/\/api\/?$/, "");
}

export function getOllamaModel(): string {
  return process.env.OLLAMA_MODEL ?? "llama3.2:3b";
}

export function getOllamaModelSettings() {
  return {
    numCtx: parseInt(process.env.OLLAMA_NUM_CTX ?? "2048", 10),
    numPredict: parseInt(process.env.OLLAMA_NUM_PREDICT ?? "400", 10),
    numThread: parseInt(process.env.OLLAMA_NUM_THREADS ?? "0", 10),
    temperature: 0.6,
  };
}

/** Pre-load model into RAM so the first chat reply is much faster. */
export async function warmupOllamaModel(): Promise<{
  ok: boolean;
  message: string;
  elapsedMs?: number;
}> {
  const host = getOllamaBaseHost();
  const model = getOllamaModel();
  const start = Date.now();

  try {
    const res = await fetch(`${host}/api/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        prompt: "Say OK",
        stream: false,
        keep_alive: "30m",
        options: {
          num_predict: 8,
          num_ctx: 512,
        },
      }),
      signal: AbortSignal.timeout(180_000),
    });

    if (!res.ok) {
      return {
        ok: false,
        message: `Ollama warmup failed (${res.status}). Is the model pulled? Run: ollama pull ${model}`,
      };
    }

    return {
      ok: true,
      message: `Model ${model} loaded and ready.`,
      elapsedMs: Date.now() - start,
    };
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Unknown error";
    return {
      ok: false,
      message: `Ollama warmup failed: ${msg}. Ensure Ollama is running.`,
    };
  }
}
