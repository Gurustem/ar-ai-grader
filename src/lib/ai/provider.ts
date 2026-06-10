import { createGroq } from "@ai-sdk/groq";
import { createOllama } from "ollama-ai-provider";
import type { LanguageModel } from "ai";
import { getOllamaModel, getOllamaModelSettings } from "@/lib/ai/ollamaConfig";

export type LLMProvider = "ollama" | "groq";

export function getProviderName(): LLMProvider {
  const name = process.env.LLM_PROVIDER ?? "ollama";
  if (name === "groq") return "groq";
  return "ollama";
}

export function getLanguageModel(): LanguageModel {
  const provider = getProviderName();

  if (provider === "groq") {
    const groq = createGroq({
      apiKey: process.env.GROQ_API_KEY,
    });
    return groq(process.env.GROQ_MODEL ?? "llama-3.1-8b-instant");
  }

  const ollama = createOllama({
    baseURL: process.env.OLLAMA_BASE_URL ?? "http://127.0.0.1:11434/api",
  });

  const settings = getOllamaModelSettings();
  return ollama(getOllamaModel(), {
    numCtx: settings.numCtx,
    numPredict: settings.numPredict,
    numThread: settings.numThread,
  });
}

export function validateProviderConfig(): { ok: boolean; error?: string } {
  const provider = getProviderName();

  if (provider === "groq" && !process.env.GROQ_API_KEY) {
    return {
      ok: false,
      error:
        "GROQ_API_KEY is required when LLM_PROVIDER=groq. Get a free key at console.groq.com",
    };
  }

  return { ok: true };
}

export function getProviderLabel(): string {
  const provider = getProviderName();
  if (provider === "groq") {
    return `Groq (${process.env.GROQ_MODEL ?? "llama-3.1-8b-instant"})`;
  }
  return `Ollama (${getOllamaModel()})`;
}
