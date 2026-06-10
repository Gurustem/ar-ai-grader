import type { ChatContext, ChatResponse } from "@/types";

export function estimateMastery(
  context: ChatContext,
  misconception?: string
): NonNullable<ChatResponse["masteryIndicators"]> {
  const userMessages = context.messages.filter((m) => m.role === "user").length;
  const base = Math.min(0.9, 0.3 + userMessages * 0.08);
  const penalty = misconception ? 0.1 : 0;
  const hintPenalty = context.currentHintLevel * 0.05;

  const score = Math.max(0.1, base - penalty - hintPenalty);
  return {
    conceptual: score,
    procedural: score + (misconception ? -0.15 : 0.05),
    communication: Math.min(0.95, 0.4 + userMessages * 0.1),
  };
}
