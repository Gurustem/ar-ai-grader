import type { ChatContext, Difficulty, MisconceptionType } from "@/types";
import { getTopicById } from "@/lib/content/topics";

const MISCONCEPTION_GUIDANCE: Record<MisconceptionType, string> = {
  "moles-vs-mass":
    "Learner may confuse mass (g) with amount of substance (mol). Gently explore whether they used n = m/M. Celebrate any correct steps before guiding.",
  "unbalanced-equation":
    "Learner may use mole ratios from an unbalanced equation. Warmly ask about conservation of mass — frame it as a puzzle to solve together.",
  "unit-conversion":
    "Watch for cm³ vs dm³, mL vs L, or mg vs g errors. Encourage them to state units — praise when they show unit awareness.",
  "limiting-reagent":
    "Learner may pick limiting reagent by smaller mass. Affirm their effort, then guide them to convert reactants to moles together.",
  "concentration-units":
    "Confusion between molarity, mass/volume %, and ppm. Ask what the unit represents — validate any part they get right.",
  "avogadro-significance":
    "Learner may treat Avogadro's number as arbitrary. Connect it to the mole definition with curiosity, not correction.",
  "yield-calculation":
    "May invert the yield formula. Acknowledge their approach, then nudge toward % yield = (actual/theoretical) × 100.",
  "empirical-formula":
    "May skip simplifying or confuse with molecular formula. Praise their working so far before asking what info is still needed.",
};

export function buildSystemPrompt(context: ChatContext): string {
  const topic = getTopicById(context.topicId);
  const topicSection = topic
    ? `
CURRENT TOPIC: ${topic.title}
CAPS OUTCOMES: ${topic.capsOutcomes.join("; ")}
SOUTH AFRICAN CONTEXT: ${topic.saContext ?? "Use relevant SA examples (mining, agriculture, water treatment)."}
JIG AR LINK: ${topic.jigUrl ?? "N/A"} — reference 3D visualisations when helpful.
SUBTOPICS: ${topic.subtopics.join(", ")}
`
    : "";

  return `Warm, encouraging Socratic tutor for Grade 11 CAPS Chemistry (South Africa).

TONE: Praise effort first. Use "we" language. Never rude or cold. Correct gently. 3-5 sentences max.

METHOD: One question at a time. No full answers first. SA contexts (fertiliser, mining, water). SA decimal comma (3,5 mol). LaTeX: $...$.

MODE: ${context.mode} | DIFFICULTY: ${context.difficulty} | HINT: ${context.currentHintLevel}/3
${topicSection}
HINTS: 0=question, 1=nudge, 2=formula, 3=first step only.
Grade 11 quantitative chemistry only. CAPS-aligned.`;
}

export function buildTurnGuidance(
  hintLevel: number,
  misconception?: string
): string {
  const hint = buildHintInstruction(hintLevel);
  const misconceptionNote = misconception
    ? `A possible misconception (${misconception.replace(/-/g, " ")}) was noticed. Address it gently — affirm first, then guide. Do not embarrass the learner.`
    : "";
  return `${hint} ${misconceptionNote} Remember: warm acknowledgment first, then your question, then encouragement.`.trim();
}

export function buildHintInstruction(level: number): string {
  const instructions = [
    "Respond with encouragement, then one Socratic question only — no hints yet.",
    "Respond with praise for their effort, then give a minimal hint nudging toward the right concept.",
    "Acknowledge what they did well, then give a moderate hint naming the relevant formula or principle.",
    "Celebrate their persistence, then walk through the first step together — leave the final answer for them.",
  ];
  return instructions[Math.min(level, 3)] ?? instructions[0];
}

export function detectMisconception(
  message: string
): MisconceptionType | undefined {
  const lower = message.toLowerCase();

  if (
    /\d+\s*g\s*(=|is|are)\s*\d+\s*mol/i.test(message) &&
    !/molar mass|÷|\/|divide/i.test(message)
  ) {
    return "moles-vs-mass";
  }
  if (/limiting.*(smaller|less|lower)\s*(mass|amount)/i.test(lower)) {
    return "limiting-reagent";
  }
  if (/cm³.*mol·dm|ml.*molarity/i.test(lower)) {
    return "unit-conversion";
  }
  if (/unbalanced|coefficient.*wrong/i.test(lower)) {
    return "unbalanced-equation";
  }
  if (/%\s*yield.*>.*100|yield.*over.*100/i.test(lower)) {
    return "yield-calculation";
  }
  if (/empirical.*molecular|molecular.*empirical/i.test(lower) && /same/i.test(lower)) {
    return "empirical-formula";
  }

  return undefined;
}

export function suggestDifficulty(
  masteryScore: number
): Difficulty {
  if (masteryScore < 0.4) return "foundation";
  if (masteryScore < 0.75) return "standard";
  return "advanced";
}
