"use client";

import { memo } from "react";
import { MathRenderer } from "./MathRenderer";
import type { ChatMessage } from "@/types";

interface MessageBubbleProps {
  message: ChatMessage;
  isStreaming?: boolean;
}

function MessageBubbleComponent({ message, isStreaming }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const showPlainText = isUser || isStreaming;

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-6`}>
      <div
        className={`flex gap-3 max-w-[88%] ${isUser ? "flex-row-reverse" : ""}`}
      >
        {!isUser && (
          <div
            className="shrink-0 w-8 h-8 rounded-full bg-accent-soft flex items-center justify-center mt-0.5"
            aria-hidden="true"
          >
            <svg
              className="w-4 h-4 text-accent"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
              />
            </svg>
          </div>
        )}

        <div
          className={`rounded-2xl px-4 py-3 min-w-[4rem] ${
            isUser
              ? "bg-ink text-white"
              : "bg-surface border border-zinc-200/80 text-ink"
          }`}
        >
          {!isUser && (
            <p className="text-[11px] font-medium tracking-wide uppercase text-ink-faint mb-1.5">
              Tutor
            </p>
          )}
          {showPlainText ? (
            <p className="text-[15px] leading-relaxed whitespace-pre-wrap">
              {message.content}
              {isStreaming && (
                <span className="inline-block w-0.5 h-4 ml-0.5 bg-ink-faint animate-pulse align-middle" />
              )}
            </p>
          ) : (
            <MathRenderer
              content={message.content}
              className="text-[15px] text-ink-muted"
            />
          )}
        </div>
      </div>
    </div>
  );
}

export const MessageBubble = memo(MessageBubbleComponent);
