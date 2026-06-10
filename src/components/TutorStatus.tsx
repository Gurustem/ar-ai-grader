"use client";

import { useEffect, useState } from "react";

interface HealthResponse {
  provider: string;
  status: string;
  message: string;
  model?: string;
  configuredModel?: string;
}

export function TutorStatus() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/health/tutor")
      .then((r) => r.json())
      .then(setHealth)
      .catch(() =>
        setHealth({
          provider: "unknown",
          status: "offline",
          message: "Could not check tutor status.",
        })
      )
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="h-12 rounded-xl bg-surface-muted animate-pulse" />;
  }

  if (!health) return null;

  const isOk = health.status === "ok";
  const label =
    health.provider === "groq"
      ? `Cloud tutor (Groq)`
      : health.provider === "ollama"
        ? "Local tutor (Ollama)"
        : "AI tutor";

  return (
    <div
      className={`rounded-xl border px-4 py-3 text-sm flex items-start gap-3 ${
        isOk
          ? "bg-surface border-zinc-200/60 text-ink-muted"
          : "bg-surface border-amber-200/80 text-amber-900"
      }`}
    >
      <span
        className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
          isOk ? "bg-emerald-500" : "bg-amber-400"
        }`}
      />
      <div>
        <p className="text-xs font-medium text-ink">
          {isOk ? `${label} ready` : `${label} not ready`}
          {(health.model || health.configuredModel) && (
            <span className="text-ink-faint font-normal">
              {" "}
              · {health.model ?? health.configuredModel}
            </span>
          )}
        </p>
        <p className="text-[11px] mt-0.5 leading-relaxed">{health.message}</p>
      </div>
    </div>
  );
}
