"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MessageBubble } from "./MessageBubble";
import { ThinkingIndicator } from "./ThinkingIndicator";
import { VoiceInput } from "./VoiceInput";
import { Sidebar } from "./Sidebar";
import { useSessionStore } from "@/lib/store/sessionStore";
import { getTopicById } from "@/lib/content/topics";
import type { ChatContext, MisconceptionType } from "@/types";
import Link from "next/link";

interface ChatInterfaceProps {
  topicId: string;
  jigId?: string;
  mode?: string;
}

const STREAM_FLUSH_MS = 80;
// Local Ollama on CPU can take several minutes — especially the first reply
const REQUEST_TIMEOUT_MS = parseInt(
  process.env.NEXT_PUBLIC_CHAT_TIMEOUT_MS ?? "600000",
  10
);

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function ChatInterface({ topicId, jigId, mode }: ChatInterfaceProps) {
  const topic = getTopicById(topicId);
  const {
    messages,
    hintLevel,
    difficulty,
    initSession,
    addMessage,
    updateMessage,
    setHintLevel,
    addMisconception,
    endSession,
    currentSessionId,
  } = useSessionStore();

  const [input, setInput] = useState("");
  const [isWaiting, setIsWaiting] = useState(false);
  const [streamingId, setStreamingId] = useState<string | null>(null);
  const [streamContent, setStreamContent] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sessionEnded, setSessionEnded] = useState(false);
  const [statusText, setStatusText] = useState<string | null>(null);
  const [modelReady, setModelReady] = useState(false);
  const [warmingUp, setWarmingUp] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);
  const warmedUp = useRef(false);
  const abortRef = useRef<AbortController | null>(null);
  const lastScrollRef = useRef(0);

  const isBusy = isWaiting || streamingId !== null || warmingUp;

  useEffect(() => {
    if (!initialized.current) {
      initSession({
        topicId,
        jigId,
        mode: (mode as ChatContext["mode"]) ?? "open-ended",
      });
      initialized.current = true;
    }
  }, [topicId, jigId, mode, initSession]);

  useEffect(() => {
    if (warmedUp.current) return;
    warmedUp.current = true;

    setWarmingUp(true);
    setStatusText("Loading AI model into memory — please wait…");

    fetch("/api/warmup", { method: "POST" })
      .then((r) => r.json())
      .then((data) => {
        if (data.ok) {
          setModelReady(true);
          setStatusText(null);
        } else {
          setStatusText(
            data.message ??
              "Could not pre-load the model. You can still try — first reply may be slow."
          );
        }
      })
      .catch(() => {
        setStatusText(
          "Could not reach Ollama. Start it with: ollama serve"
        );
      })
      .finally(() => setWarmingUp(false));
  }, []);

  useEffect(() => {
    const now = Date.now();
    if (now - lastScrollRef.current < 150) return;
    lastScrollRef.current = now;
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, streamContent, isWaiting, streamingId]);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  const sendMessage = useCallback(
    async (text: string, requestHint = false) => {
      if (!text.trim() || isBusy) return;

      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

      addMessage({ role: "user", content: text.trim() });
      setInput("");
      setIsWaiting(true);
      setStreamContent("");
      setStatusText("Sending to tutor…");

      const context: ChatContext = {
        topicId,
        jigId,
        mode: (mode as ChatContext["mode"]) ?? "open-ended",
        difficulty,
        messages: [
          ...messages,
          {
            id: "pending",
            role: "user",
            content: text.trim(),
            timestamp: Date.now(),
          },
        ],
        currentHintLevel: hintLevel as 0 | 1 | 2 | 3,
        sessionId: currentSessionId ?? "temp",
      };

      const assistantId = generateId();
      let assistantAdded = false;
      let lastFlush = 0;

      try {
        setStatusText(
          modelReady
            ? "Tutor is thinking…"
            : "Tutor is thinking — first reply can take 2–3 minutes while the model loads…"
        );

        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: text.trim(), context, requestHint }),
          signal: controller.signal,
        });

        const contentType = res.headers.get("Content-Type") ?? "";

        if (!res.ok || contentType.includes("application/json")) {
          const data = await res.json();
          if (!assistantAdded) {
            addMessage({
              role: "assistant",
              id: assistantId,
              content:
                data.error ??
                "Something went wrong on our end — please try again when you're ready.",
            });
          } else {
            updateMessage(assistantId, {
              content:
                data.error ??
                "Something went wrong on our end — please try again when you're ready.",
            });
          }
          return;
        }

        const newHintLevel = parseInt(
          res.headers.get("X-Hint-Level") ?? String(hintLevel),
          10
        );
        const misconception = res.headers.get("X-Misconception") || undefined;
        const shouldEnd = res.headers.get("X-Should-End-Session") === "true";
        const masteryConceptual = parseFloat(
          res.headers.get("X-Mastery-Conceptual") ?? "0.5"
        );

        setHintLevel(newHintLevel);
        if (misconception) {
          addMisconception(misconception as MisconceptionType);
        }

        const reader = res.body?.getReader();
        if (!reader) {
          addMessage({
            role: "assistant",
            id: assistantId,
            content:
              "I couldn't get a response — please try sending your message again.",
          });
          return;
        }

        setIsWaiting(false);
        setStreamingId(assistantId);
        setStatusText("Tutor is responding…");

        const decoder = new TextDecoder();
        let reply = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          reply += decoder.decode(value, { stream: true });

          const now = Date.now();
          if (!assistantAdded && reply.length > 0) {
            assistantAdded = true;
            addMessage({ role: "assistant", content: reply, id: assistantId });
            setStreamContent(reply);
            lastFlush = now;
          } else if (now - lastFlush >= STREAM_FLUSH_MS) {
            lastFlush = now;
            setStreamContent(reply);
          }
        }

        const finalContent =
          reply ||
          "I'm having a little trouble with that — could you rephrase your thinking? Take your time.";

        if (!assistantAdded) {
          addMessage({
            role: "assistant",
            id: assistantId,
            content: finalContent,
            hintLevel: newHintLevel as 0 | 1 | 2 | 3,
            misconceptionDetected: misconception as MisconceptionType | undefined,
          });
        } else {
          updateMessage(assistantId, {
            content: finalContent,
            hintLevel: newHintLevel as 0 | 1 | 2 | 3,
            misconceptionDetected: misconception as MisconceptionType | undefined,
          });
        }

        setStreamContent("");

        if (shouldEnd) {
          setSessionEnded(true);
          endSession({
            masteryScore: masteryConceptual,
            strengths: ["Stayed engaged and kept trying"],
            improvements: misconception
              ? [`Review: ${misconception.replace(/-/g, " ")}`]
              : ["Keep practising — you're building solid skills"],
          });
        }
      } catch (error) {
        const isAbort = error instanceof Error && error.name === "AbortError";
        const content = isAbort
          ? "This is taking longer than expected. Try: (1) wait for 'Model loaded' on page load, (2) run `ollama run llama3.2:3b` in a terminal to keep the model warm."
          : "I couldn't connect just now. Make sure Ollama is running (`ollama serve`), then try again.";

        if (!assistantAdded) {
          addMessage({ role: "assistant", id: assistantId, content });
        } else {
          updateMessage(assistantId, { content });
        }
      } finally {
        clearTimeout(timeoutId);
        setIsWaiting(false);
        setStreamingId(null);
        setStreamContent("");
        setStatusText(null);
        abortRef.current = null;
      }
    },
    [
      isBusy,
      addMessage,
      updateMessage,
      topicId,
      jigId,
      mode,
      difficulty,
      messages,
      hintLevel,
      currentSessionId,
      setHintLevel,
      addMisconception,
      endSession,
      modelReady,
    ]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="flex h-screen bg-surface-subtle">
      <div className="flex flex-col flex-1 min-w-0">
        <header className="bg-surface/80 backdrop-blur-md border-b border-zinc-200/60 px-5 py-4 flex items-center justify-between shrink-0">
          <div className="min-w-0">
            <Link
              href="/"
              className="text-xs text-ink-faint hover:text-ink-muted transition-colors"
            >
              ← Back
            </Link>
            <h1 className="font-medium text-ink text-sm sm:text-base truncate mt-0.5">
              {topic?.title ?? "Chemistry Tutor"}
            </h1>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {isBusy && (
              <span className="text-xs text-accent animate-pulse hidden sm:inline">
                Working…
              </span>
            )}
            {hintLevel > 0 && (
              <span className="text-xs text-ink-muted bg-surface-muted px-2.5 py-1 rounded-full">
                Hint {hintLevel}/3
              </span>
            )}
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 text-ink-faint hover:text-ink-muted hover:bg-surface-muted rounded-lg transition-colors"
              aria-label="Open panel"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 custom-scrollbar">
          <div className="max-w-2xl mx-auto">
            {messages.map((msg) => {
              const isActiveStream = msg.id === streamingId;
              const displayMessage = isActiveStream
                ? { ...msg, content: streamContent || msg.content }
                : msg;

              return (
                <MessageBubble
                  key={msg.id}
                  message={displayMessage}
                  isStreaming={isActiveStream}
                />
              );
            })}

            {warmingUp && (
              <ThinkingIndicator message="Loading AI model — this one-time step speeds up replies…" />
            )}
            {isWaiting && !warmingUp && <ThinkingIndicator />}

            {sessionEnded && (
              <div className="bg-accent-soft border border-accent/10 rounded-2xl p-6 mb-6 text-center">
                <p className="font-medium text-ink mb-1">
                  Well done on finishing this session
                </p>
                <p className="text-sm text-ink-muted mb-4">
                  You showed real effort today. Review your progress or head
                  back to the AR model.
                </p>
                <Link
                  href="/progress"
                  className="inline-block bg-accent text-white text-sm px-5 py-2.5 rounded-full hover:bg-accent-hover transition-colors"
                >
                  View progress
                </Link>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </main>

        <footer className="bg-surface border-t border-zinc-200/60 p-4 sm:p-5 shrink-0">
          <form
            onSubmit={handleSubmit}
            className="flex gap-2 max-w-2xl mx-auto items-center"
          >
            <VoiceInput
              onTranscript={(t) =>
                setInput((prev) => (prev ? `${prev} ${t}` : t))
              }
              disabled={isBusy || sessionEnded}
            />
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                warmingUp
                  ? "Loading model…"
                  : isBusy
                    ? "Please wait for the tutor…"
                    : "Share your thinking…"
              }
              disabled={isBusy || sessionEnded}
              className="flex-1 bg-surface-subtle border-0 rounded-full px-5 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-accent/20 disabled:opacity-50 transition-shadow"
            />
            <button
              type="button"
              onClick={() =>
                sendMessage(input || "I'd like a hint, please.", true)
              }
              disabled={isBusy || sessionEnded}
              className="hidden sm:inline-flex px-4 py-3 text-sm text-ink-muted hover:text-ink hover:bg-surface-muted rounded-full transition-colors disabled:opacity-40"
            >
              Hint
            </button>
            <button
              type="submit"
              disabled={isBusy || !input.trim() || sessionEnded}
              className="p-3 bg-ink text-white rounded-full hover:bg-zinc-800 disabled:opacity-30 transition-colors"
              aria-label="Send message"
            >
              {isBusy ? (
                <svg
                  className="w-4 h-4 animate-spin"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
              ) : (
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                  />
                </svg>
              )}
            </button>
          </form>
          <p className="text-center text-[11px] text-ink-faint mt-3 max-w-2xl mx-auto">
            {statusText ??
              "Mistakes are part of learning — take your time and explain your reasoning."}
          </p>
        </footer>
      </div>

      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </div>
  );
}
