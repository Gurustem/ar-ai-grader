import type { Badge } from "@/types";

export const BADGES: Omit<Badge, "earnedAt">[] = [
  {
    id: "first-session",
    title: "First Steps",
    description: "Completed your first tutoring session.",
  },
  {
    id: "mole-master",
    title: "Mole Master",
    description: "Demonstrated strong understanding of the mole concept.",
  },
  {
    id: "stoich-star",
    title: "Stoich Star",
    description: "Excelled in stoichiometric calculations.",
  },
  {
    id: "hint-independent",
    title: "Independent Thinker",
    description: "Solved problems with minimal hints.",
  },
  {
    id: "streak-3",
    title: "On a Roll",
    description: "Maintained a 3-day learning streak.",
  },
];
