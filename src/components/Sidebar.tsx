"use client";

import Link from "next/link";
import { GLOSSARY } from "@/lib/content/glossary";
import { getTopicById } from "@/lib/content/topics";
import { useSessionStore } from "@/lib/store/sessionStore";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const { topicId, badges, streak } = useSessionStore();
  const topic = getTopicById(topicId);
  const glossaryEntries = Object.entries(GLOSSARY).slice(0, 5);

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-ink/20 backdrop-blur-sm z-40"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed top-0 right-0 h-full w-72 bg-surface border-l border-zinc-200/60 z-50 transform transition-transform duration-300 ease-out overflow-y-auto custom-scrollbar shadow-soft ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!open}
      >
        <div className="p-5 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-ink">Panel</h2>
            <button
              onClick={onClose}
              className="p-1.5 text-ink-faint hover:text-ink-muted rounded-lg"
              aria-label="Close"
            >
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {topic && (
            <section>
              <h3 className="text-[11px] font-medium tracking-wider uppercase text-ink-faint mb-2">
                Topic
              </h3>
              <p className="text-sm font-medium text-ink">{topic.title}</p>
              {topic.jigUrl && (
                <a
                  href={topic.jigUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 mt-2 text-xs text-accent hover:text-accent-hover transition-colors"
                >
                  View AR model
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                    />
                  </svg>
                </a>
              )}
            </section>
          )}

          <section>
            <h3 className="text-[11px] font-medium tracking-wider uppercase text-ink-faint mb-3">
              Your progress
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-surface-subtle rounded-xl p-3 text-center">
                <p className="text-xl font-medium text-ink">{streak}</p>
                <p className="text-[11px] text-ink-faint mt-0.5">day streak</p>
              </div>
              <div className="bg-surface-subtle rounded-xl p-3 text-center">
                <p className="text-xl font-medium text-ink">{badges.length}</p>
                <p className="text-[11px] text-ink-faint mt-0.5">badges</p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-[11px] font-medium tracking-wider uppercase text-ink-faint mb-3">
              Key terms
            </h3>
            <dl className="space-y-3">
              {glossaryEntries.map(([term, def]) => (
                <div key={term}>
                  <dt className="text-xs font-medium text-ink capitalize">
                    {term}
                  </dt>
                  <dd className="text-[11px] text-ink-muted mt-0.5 leading-relaxed">
                    {def}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <nav className="space-y-1 pt-2 border-t border-zinc-200/60">
            <Link
              href="/progress"
              className="block text-xs text-ink-muted hover:text-ink py-1.5 transition-colors"
            >
              Progress report
            </Link>
            <Link
              href="/"
              className="block text-xs text-ink-muted hover:text-ink py-1.5 transition-colors"
            >
              All topics
            </Link>
          </nav>
        </div>
      </aside>
    </>
  );
}
