export type Difficulty = "foundation" | "standard" | "advanced";

export type MisconceptionType =
  | "moles-vs-mass"
  | "unbalanced-equation"
  | "unit-conversion"
  | "limiting-reagent"
  | "concentration-units"
  | "avogadro-significance"
  | "yield-calculation"
  | "empirical-formula";

export type AssessmentMode =
  | "formative-quiz"
  | "open-ended"
  | "conceptual-depth"
  | "error-diagnosis";

export type HintLevel = 0 | 1 | 2 | 3;

export interface Topic {
  id: string;
  title: string;
  description: string;
  capsOutcomes: string[];
  jigId?: string;
  jigUrl?: string;
  subtopics: string[];
  saContext?: string;
}

export interface SocraticPrompt {
  id: string;
  topicId: string;
  subtopic: string;
  difficulty: Difficulty;
  misconception?: MisconceptionType;
  mode: AssessmentMode;
  question: string;
  followUps: string[];
  hints: [string, string, string];
  capsReference: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: number;
  hintLevel?: HintLevel;
  misconceptionDetected?: MisconceptionType;
}

export interface LearnerProfile {
  id: string;
  name?: string;
  createdAt: number;
  sessions: SessionSummary[];
  strengths: string[];
  areasForImprovement: string[];
  badges: Badge[];
  streak: number;
  lastActive: number;
}

export interface SessionSummary {
  id: string;
  topicId: string;
  topicTitle: string;
  startedAt: number;
  endedAt?: number;
  messageCount: number;
  hintLevelsUsed: number;
  misconceptionsAddressed: MisconceptionType[];
  masteryScore: number;
  strengths: string[];
  improvements: string[];
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  earnedAt: number;
}

export interface ChatContext {
  topicId: string;
  jigId?: string;
  mode: AssessmentMode;
  difficulty: Difficulty;
  messages: ChatMessage[];
  currentHintLevel: HintLevel;
  sessionId: string;
}

export interface ChatRequest {
  message: string;
  context: ChatContext;
  requestHint?: boolean;
}

export interface ChatResponse {
  reply: string;
  hintLevel: HintLevel;
  misconceptionDetected?: MisconceptionType;
  suggestedFollowUp?: string;
  masteryIndicators?: {
    conceptual: number;
    procedural: number;
    communication: number;
  };
  shouldEndSession?: boolean;
}
