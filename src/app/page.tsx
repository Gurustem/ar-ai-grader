import { TOPICS } from "@/lib/content/topics";
import { TopicCard } from "@/components/TopicCard";
import { TutorStatus } from "@/components/TutorStatus";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-surface-subtle">
      <header className="border-b border-zinc-200/60 bg-surface/80 backdrop-blur-md">
        <div className="max-w-3xl mx-auto px-5 py-8 sm:py-10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-medium tracking-wider uppercase text-ink-faint mb-2">
                Grade 11 · CAPS Chemistry
              </p>
              <h1 className="text-2xl sm:text-3xl font-medium text-ink tracking-tight">
                AR AI Grader
              </h1>
              <p className="text-ink-muted mt-2 text-sm sm:text-base leading-relaxed max-w-md">
                A patient tutor that helps you think through chemistry — step by step, at your pace.
              </p>
            </div>
            <Link
              href="/progress"
              className="shrink-0 text-xs text-ink-muted hover:text-ink border border-zinc-200/80 px-3 py-1.5 rounded-full transition-colors mt-1"
            >
              Progress
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-5 py-8 sm:py-10 space-y-10">
        <TutorStatus />

        <section>
          <h2 className="text-[11px] font-medium tracking-wider uppercase text-ink-faint mb-4">
            Choose a topic
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {TOPICS.map((topic) => (
              <TopicCard key={topic.id} topic={topic} />
            ))}
          </div>
        </section>

        <footer className="pt-4 border-t border-zinc-200/60">
          <p className="text-[11px] text-ink-faint text-center">
            Your data stays on your device · POPIA-friendly
          </p>
        </footer>
      </main>
    </div>
  );
}
