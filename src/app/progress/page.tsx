import { ProgressReport } from "@/components/ProgressReport";
import Link from "next/link";

export default function ProgressPage() {
  return (
    <div className="min-h-screen bg-surface-subtle">
      <header className="border-b border-zinc-200/60 bg-surface/80 backdrop-blur-md">
        <div className="max-w-3xl mx-auto px-5 py-6 flex items-center gap-4">
          <Link
            href="/"
            className="text-xs text-ink-faint hover:text-ink-muted transition-colors"
          >
            ← Back
          </Link>
          <h1 className="font-medium text-ink text-sm">Progress</h1>
        </div>
      </header>
      <main className="px-5 py-8">
        <ProgressReport />
      </main>
    </div>
  );
}
