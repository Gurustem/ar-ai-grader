"use client";

interface ThinkingIndicatorProps {
  message?: string;
}

export function ThinkingIndicator({
  message = "Thinking — this can take up to a minute on first reply…",
}: ThinkingIndicatorProps) {
  return (
    <div className="flex gap-3 mb-6" role="status" aria-live="polite">
      <div
        className="shrink-0 w-8 h-8 rounded-full bg-accent-soft flex items-center justify-center"
        aria-hidden="true"
      >
        <svg
          className="w-4 h-4 text-accent animate-pulse"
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
      <div className="bg-surface border border-zinc-200/80 rounded-2xl px-4 py-3">
        <p className="text-[11px] font-medium tracking-wide uppercase text-ink-faint mb-2">
          Tutor
        </p>
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <span className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce" />
            <span className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce [animation-delay:0.15s]" />
            <span className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce [animation-delay:0.3s]" />
          </div>
          <span className="text-sm text-ink-muted">{message}</span>
        </div>
      </div>
    </div>
  );
}
