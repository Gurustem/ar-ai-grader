"use client";

import { useSearchParams } from "next/navigation";
import { ChatInterface } from "@/components/ChatInterface";
import { getTopicByJigId } from "@/lib/content/topics";

export function ChatPageClient() {
  const searchParams = useSearchParams();
  const topicParam = searchParams.get("topic");
  const jigId = searchParams.get("jigId") ?? undefined;
  const mode = searchParams.get("mode") ?? undefined;

  const topicFromJig = jigId ? getTopicByJigId(jigId) : undefined;
  const topicId = topicParam ?? topicFromJig?.id ?? "stoichiometry";

  return <ChatInterface topicId={topicId} jigId={jigId} mode={mode} />;
}
