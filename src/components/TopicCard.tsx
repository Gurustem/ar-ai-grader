"use client";

import Link from "next/link";
import type { Topic } from "@/types";

interface TopicCardProps {
  topic: Topic;
  jigId?: string;
}

export function TopicCard({ topic, jigId }: TopicCardProps) {
  const params = new URLSearchParams({ topic: topic.id });
  if (jigId || topic.jigId) params.set("jigId", jigId ?? topic.jigId ?? "");

  return (
    <article className="group bg-surface rounded-2xl border border-zinc-200/60 p-5 hover:border-zinc-300/80 transition-all duration-200">
      <h3 className="font-medium text-ink text-[15px] mb-1.5">{topic.title}</h3>
      <p className="text-sm text-ink-muted leading-relaxed mb-4 line-clamp-2">
        {topic.description}
      </p>
      <div className="flex flex-wrap gap-2">
        <Link
          href={`/chat?${params.toString()}`}
          className="inline-flex items-center text-sm font-medium bg-ink text-white px-4 py-2 rounded-full hover:bg-zinc-800 transition-colors"
        >
          Start session
        </Link>
        {topic.jigUrl && (
          <a
            href={topic.jigUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-sm text-ink-muted px-4 py-2 rounded-full border border-zinc-200/80 hover:border-zinc-300 hover:text-ink transition-colors"
          >
            AR model
          </a>
        )}
      </div>
    </article>
  );
}
