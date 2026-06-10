import { streamText } from "ai";
import { NextRequest } from "next/server";
import type { ChatRequest } from "@/types";
import { detectMisconception } from "@/lib/socratic/prompts";
import { rateLimit } from "@/lib/utils/rateLimit";
import { buildChatMessages } from "@/lib/ai/buildMessages";
import { estimateMastery } from "@/lib/ai/estimateMastery";
import {
  getLanguageModel,
  getProviderLabel,
  validateProviderConfig,
} from "@/lib/ai/provider";

export const maxDuration = 300;
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    const limit = parseInt(process.env.RATE_LIMIT_PER_MINUTE ?? "20", 10);
    const { success, remaining } = rateLimit(ip, limit);

    if (!success) {
      return new Response(
        JSON.stringify({ error: "Too many requests. Please wait a moment." }),
        { status: 429, headers: { "Content-Type": "application/json" } }
      );
    }

    const config = validateProviderConfig();
    if (!config.ok) {
      return new Response(JSON.stringify({ error: config.error }), {
        status: 503,
        headers: { "Content-Type": "application/json" },
      });
    }

    const body: ChatRequest = await req.json();
    const { message, context, requestHint } = body;

    if (!message?.trim() || !context?.topicId) {
      return new Response(
        JSON.stringify({ error: "Message and topic context are required." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    let hintLevel = context.currentHintLevel;
    if (requestHint) {
      hintLevel = Math.min(3, hintLevel + 1) as 0 | 1 | 2 | 3;
    }

    const misconception = detectMisconception(message);
    const { system, messages } = buildChatMessages(
      message,
      context,
      hintLevel,
      misconception
    );

    const messageCount = context.messages.length + 1;
    const shouldEndSession = messageCount >= 12;
    const mastery = estimateMastery(context, misconception);

    const result = streamText({
      model: getLanguageModel(),
      system,
      messages,
      temperature: 0.6,
      maxTokens: parseInt(process.env.OLLAMA_NUM_PREDICT ?? "400", 10),
      onError: (error) => {
        console.error("LLM stream error:", error);
      },
    });

    return result.toTextStreamResponse({
      headers: {
        "X-RateLimit-Remaining": String(remaining),
        "X-Provider": getProviderLabel(),
        "X-Hint-Level": String(hintLevel),
        "X-Misconception": misconception ?? "",
        "X-Should-End-Session": String(shouldEndSession),
        "X-Mastery-Conceptual": String(mastery.conceptual),
        "X-Mastery-Procedural": String(mastery.procedural),
        "X-Mastery-Communication": String(mastery.communication),
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);
    const message =
      error instanceof Error ? error.message : "Unknown error";
    const isConnectionError =
      message.includes("ECONNREFUSED") ||
      message.includes("fetch failed") ||
      message.includes("connect");

    return new Response(
      JSON.stringify({
        error: isConnectionError
          ? "Cannot reach the LLM. Start Ollama (ollama serve) and pull a model (ollama pull llama3.2:3b), or switch LLM_PROVIDER to groq."
          : "Failed to process your message. Please try again.",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
