import type { CoreMessage } from "ai";
import type { ChatContext } from "@/types";
import {
  buildSystemPrompt,
  buildTurnGuidance,
} from "@/lib/socratic/prompts";
import { getRandomPrompt } from "@/lib/content/questionBank";

export function buildChatMessages(
  message: string,
  context: ChatContext,
  hintLevel: number,
  misconception?: string
): { system: string; messages: CoreMessage[] } {
  const turnGuidance = buildTurnGuidance(hintLevel, misconception);
  const starterPrompt = getRandomPrompt(context.topicId, context.difficulty);

  let system = buildSystemPrompt({
    ...context,
    currentHintLevel: hintLevel as 0 | 1 | 2 | 3,
  });

  system += `\n\nCURRENT TURN GUIDANCE: ${turnGuidance}`;

  if (context.messages.length <= 1 && starterPrompt) {
    system += `\n\nSuggested question to adapt: "${starterPrompt.question}". Follow-ups: ${starterPrompt.followUps.join("; ")}`;
  }

  const messages: CoreMessage[] = [];

  for (const msg of context.messages.slice(-12)) {
    if (msg.role === "user" || msg.role === "assistant") {
      messages.push({ role: msg.role, content: msg.content });
    }
  }

  // Keep the learner's message clean — tone instructions stay in system prompt
  messages.push({ role: "user", content: message });

  return { system, messages };
}
