"use client";

import { useSessionStore } from "@/lib/store/sessionStore";
import Link from "next/link";

export function ProgressReport() {
  const { getProfile, exportData, learnerName, setLearnerName } =
    useSessionStore();
  const profile = getProfile();

  const exportCSV = () => {
    const headers = [
      "Session ID",
      "Topic",
      "Date",
      "Messages",
      "Mastery Score",
      "Strengths",
      "Improvements",
    ];
    const rows = profile.sessions.map((s) => [
      s.id,
      s.topicTitle,
      new Date(s.startedAt).toLocaleDateString(),
      s.messageCount,
      (s.masteryScore * 100).toFixed(0) + "%",
      s.strengths.join("; "),
      s.improvements.join("; "),
    ]);
    const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
    downloadFile(csv, "ar-ai-grader-progress.csv", "text/csv");
  };

  const exportJSON = () => {
    downloadFile(exportData(), "ar-ai-grader-progress.json", "application/json");
  };

  const exportPDF = () => {
    const html = `
      <html><head><title>AR AI Grader Progress</title>
      <style>body{font-family:sans-serif;padding:2rem;color:#0f2744}
      h1{color:#1a6fb5}table{border-collapse:collapse;width:100%;margin:1rem 0}
      th,td{border:1px solid #ccc;padding:8px;text-align:left}
      th{background:#e8f4fc}</style></head><body>
      <h1>AR AI Grader — Progress Report</h1>
      <p>Learner: ${learnerName || "Anonymous"} | Generated: ${new Date().toLocaleString()}</p>
      <p>Streak: ${profile.streak} days | Badges: ${profile.badges.length}</p>
      <h2>Sessions (${profile.sessions.length})</h2>
      <table><tr><th>Topic</th><th>Date</th><th>Score</th><th>Messages</th></tr>
      ${profile.sessions
        .map(
          (s) =>
            `<tr><td>${s.topicTitle}</td><td>${new Date(s.startedAt).toLocaleDateString()}</td><td>${(s.masteryScore * 100).toFixed(0)}%</td><td>${s.messageCount}</td></tr>`
        )
        .join("")}
      </table>
      <h2>Strengths</h2><ul>${profile.strengths.map((s) => `<li>${s}</li>`).join("")}</ul>
      <h2>Areas for Improvement</h2><ul>${profile.areasForImprovement.map((s) => `<li>${s}</li>`).join("")}</ul>
      </body></html>`;
    const win = window.open("", "_blank");
    if (win) {
      win.document.write(html);
      win.document.close();
      win.print();
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <label className="block text-xs font-medium text-ink-faint mb-2">
          Your name (optional)
        </label>
        <input
          type="text"
          value={learnerName}
          onChange={(e) => setLearnerName(e.target.value)}
          placeholder="Enter your name"
          className="bg-surface-subtle border-0 rounded-full px-4 py-2.5 text-sm w-full max-w-xs focus:outline-none focus:ring-2 focus:ring-accent/20"
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
        <StatCard label="Sessions" value={profile.sessions.length} />
        <StatCard label="Streak" value={`${profile.streak}d`} />
        <StatCard label="Badges" value={profile.badges.length} />
        <StatCard
          label="Avg Mastery"
          value={
            profile.sessions.length
              ? `${(
                  (profile.sessions.reduce((a, s) => a + s.masteryScore, 0) /
                    profile.sessions.length) *
                  100
                ).toFixed(0)}%`
              : "—"
          }
        />
      </div>

      {profile.badges.length > 0 && (
        <section className="mb-10">
          <h2 className="text-[11px] font-medium tracking-wider uppercase text-ink-faint mb-3">
            Badges
          </h2>
          <div className="flex flex-wrap gap-2">
            {profile.badges.map((b) => (
              <div
                key={b.id}
                className="bg-accent-soft border border-accent/10 rounded-full px-4 py-1.5"
                title={b.description}
              >
                <span className="text-xs font-medium text-ink">{b.title}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {profile.sessions.length > 0 ? (
        <section className="mb-10">
          <h2 className="text-[11px] font-medium tracking-wider uppercase text-ink-faint mb-3">
            Sessions
          </h2>
          <div className="space-y-2">
            {profile.sessions
              .slice()
              .reverse()
              .map((s) => (
                <div
                  key={s.id}
                  className="bg-surface border border-zinc-200/60 rounded-xl p-4"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm font-medium text-ink">{s.topicTitle}</p>
                      <p className="text-[11px] text-ink-faint mt-0.5">
                        {new Date(s.startedAt).toLocaleString()} ·{" "}
                        {s.messageCount} messages
                      </p>
                    </div>
                    <span className="text-sm font-medium text-accent">
                      {(s.masteryScore * 100).toFixed(0)}%
                    </span>
                  </div>
                  {s.strengths.length > 0 && (
                    <p className="text-[11px] text-ink-muted mt-2">
                      {s.strengths.join(", ")}
                    </p>
                  )}
                </div>
              ))}
          </div>
        </section>
      ) : (
        <div className="bg-surface border border-zinc-200/60 rounded-2xl p-10 text-center mb-10">
          <p className="text-ink-muted text-sm mb-4">No sessions yet — your first one is just a click away.</p>
          <Link
            href="/"
            className="inline-block bg-ink text-white px-5 py-2.5 rounded-full text-sm hover:bg-zinc-800 transition-colors"
          >
            Choose a topic
          </Link>
        </div>
      )}

      <section>
        <h2 className="text-[11px] font-medium tracking-wider uppercase text-ink-faint mb-3">
          Export
        </h2>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={exportCSV}
            className="px-4 py-2 text-xs text-ink-muted border border-zinc-200/80 rounded-full hover:border-zinc-300 hover:text-ink transition-colors"
          >
            CSV
          </button>
          <button
            onClick={exportJSON}
            className="px-4 py-2 text-xs text-ink-muted border border-zinc-200/80 rounded-full hover:border-zinc-300 hover:text-ink transition-colors"
          >
            JSON
          </button>
          <button
            onClick={exportPDF}
            className="px-4 py-2 text-xs text-ink-muted border border-zinc-200/80 rounded-full hover:border-zinc-300 hover:text-ink transition-colors"
          >
            Print / PDF
          </button>
        </div>
        <p className="text-[11px] text-ink-faint mt-3">
          Data is stored locally on your device (POPIA-friendly). With Ollama,
          chat stays on your machine. Cloud providers (e.g. Groq) only receive
          chat messages when configured.
        </p>
      </section>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-surface border border-zinc-200/60 rounded-xl p-4 text-center">
      <p className="text-xl font-medium text-ink">{value}</p>
      <p className="text-[11px] text-ink-faint mt-0.5">{label}</p>
    </div>
  );
}

function downloadFile(content: string, filename: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
