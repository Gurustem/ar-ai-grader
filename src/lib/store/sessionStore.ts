"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  AssessmentMode,
  Badge,
  ChatMessage,
  Difficulty,
  LearnerProfile,
  MisconceptionType,
  SessionSummary,
} from "@/types";
import { getTopicById } from "@/lib/content/topics";
import { BADGES } from "@/lib/content/badges";

interface SessionState {
  learnerId: string;
  learnerName: string;
  currentSessionId: string | null;
  topicId: string;
  jigId: string | null;
  mode: AssessmentMode;
  difficulty: Difficulty;
  messages: ChatMessage[];
  hintLevel: number;
  misconceptionsAddressed: MisconceptionType[];
  sessions: SessionSummary[];
  badges: Badge[];
  streak: number;
  lastActive: number;

  setLearnerName: (name: string) => void;
  initSession: (params: {
    topicId: string;
    jigId?: string;
    mode?: AssessmentMode;
    difficulty?: Difficulty;
  }) => void;
  addMessage: (
    message: Omit<ChatMessage, "id" | "timestamp"> & { id?: string }
  ) => string;
  updateMessage: (
    id: string,
    updates: Partial<Pick<ChatMessage, "content" | "hintLevel" | "misconceptionDetected">>
  ) => void;
  setHintLevel: (level: number) => void;
  addMisconception: (m: MisconceptionType) => void;
  endSession: (summary: Partial<SessionSummary>) => void;
  getProfile: () => LearnerProfile;
  exportData: () => string;
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set, get) => ({
      learnerId: generateId(),
      learnerName: "",
      currentSessionId: null,
      topicId: "stoichiometry",
      jigId: null,
      mode: "open-ended",
      difficulty: "standard",
      messages: [],
      hintLevel: 0,
      misconceptionsAddressed: [],
      sessions: [],
      badges: [],
      streak: 0,
      lastActive: Date.now(),

      setLearnerName: (name) => set({ learnerName: name }),

      initSession: ({ topicId, jigId, mode, difficulty }) => {
        const sessionId = generateId();
        const topic = getTopicById(topicId);
        const welcome: ChatMessage = {
          id: generateId(),
          role: "assistant",
          content: topic
            ? `Hi there — great to have you here! We'll be exploring **${topic.title}** together today.\n\n${topic.description}\n\nThere's no pressure to be perfect. I'm here to help you think things through step by step.\n\nTo start gently: *What do you already know about this topic from the AR experience?* Even a small idea is a good beginning.`
            : "Hi there — welcome! I'm here to help you explore chemistry at your own pace. What topic would you like to work on today?",
          timestamp: Date.now(),
        };

        set({
          currentSessionId: sessionId,
          topicId,
          jigId: jigId ?? null,
          mode: mode ?? "open-ended",
          difficulty: difficulty ?? "standard",
          messages: [welcome],
          hintLevel: 0,
          misconceptionsAddressed: [],
          lastActive: Date.now(),
        });
      },

      addMessage: (message) => {
        const id = message.id ?? generateId();
        set((state) => ({
          messages: [
            ...state.messages,
            {
              ...message,
              id,
              timestamp: Date.now(),
            },
          ],
          lastActive: Date.now(),
        }));
        return id;
      },

      updateMessage: (id, updates) =>
        set((state) => ({
          messages: state.messages.map((m) =>
            m.id === id ? { ...m, ...updates } : m
          ),
          lastActive: Date.now(),
        })),

      setHintLevel: (level) => set({ hintLevel: Math.min(3, Math.max(0, level)) }),

      addMisconception: (m) =>
        set((state) => ({
          misconceptionsAddressed: state.misconceptionsAddressed.includes(m)
            ? state.misconceptionsAddressed
            : [...state.misconceptionsAddressed, m],
        })),

      endSession: (summary) => {
        const state = get();
        const topic = getTopicById(state.topicId);
        const sessionSummary: SessionSummary = {
          id: state.currentSessionId ?? generateId(),
          topicId: state.topicId,
          topicTitle: topic?.title ?? state.topicId,
          startedAt: state.messages[0]?.timestamp ?? Date.now(),
          endedAt: Date.now(),
          messageCount: state.messages.length,
          hintLevelsUsed: state.hintLevel,
          misconceptionsAddressed: state.misconceptionsAddressed,
          masteryScore: summary.masteryScore ?? 0.5,
          strengths: summary.strengths ?? [],
          improvements: summary.improvements ?? [],
        };

        const newBadges = checkBadges(state, sessionSummary);
        const today = new Date().toDateString();
        const lastDay = new Date(state.lastActive).toDateString();
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        let newStreak = state.streak;
        if (lastDay === yesterday) newStreak += 1;
        else if (lastDay !== today) newStreak = 1;

        set({
          sessions: [...state.sessions, sessionSummary],
          badges: [...state.badges, ...newBadges],
          streak: newStreak,
          currentSessionId: null,
        });
      },

      getProfile: () => {
        const state = get();
        const allStrengths = state.sessions.flatMap((s) => s.strengths);
        const allImprovements = state.sessions.flatMap((s) => s.improvements);
        return {
          id: state.learnerId,
          name: state.learnerName || undefined,
          createdAt: state.sessions[0]?.startedAt ?? Date.now(),
          sessions: state.sessions,
          strengths: [...new Set(allStrengths)].slice(0, 5),
          areasForImprovement: [...new Set(allImprovements)].slice(0, 5),
          badges: state.badges,
          streak: state.streak,
          lastActive: state.lastActive,
        };
      },

      exportData: () => {
        const profile = get().getProfile();
        return JSON.stringify(profile, null, 2);
      },
    }),
    {
      name: "ar-ai-grader-session",
      // Don't persist live chat — avoids UI jumps when old messages rehydrate mid-session
      partialize: (state) => ({
        learnerId: state.learnerId,
        learnerName: state.learnerName,
        topicId: state.topicId,
        jigId: state.jigId,
        mode: state.mode,
        difficulty: state.difficulty,
        sessions: state.sessions,
        badges: state.badges,
        streak: state.streak,
        lastActive: state.lastActive,
      }),
    }
  )
);

function checkBadges(
  state: SessionState,
  session: SessionSummary
): Badge[] {
  const earned: Badge[] = [];
  const existing = new Set(state.badges.map((b) => b.id));

  const checks: Array<{ id: string; condition: boolean }> = [
    { id: "first-session", condition: state.sessions.length === 0 },
    {
      id: "mole-master",
      condition:
        session.topicId === "mole-concept" && session.masteryScore >= 0.7,
    },
    {
      id: "stoich-star",
      condition:
        session.topicId === "stoichiometry" && session.masteryScore >= 0.7,
    },
    {
      id: "hint-independent",
      condition: session.hintLevelsUsed === 0 && session.messageCount >= 6,
    },
    {
      id: "streak-3",
      condition: state.streak >= 2,
    },
  ];

  for (const check of checks) {
    if (check.condition && !existing.has(check.id)) {
      const def = BADGES.find((b) => b.id === check.id);
      if (def) {
        earned.push({ ...def, earnedAt: Date.now() });
      }
    }
  }

  return earned;
}
