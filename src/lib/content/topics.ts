import type { Topic } from "@/types";

export const JIG_LINKS = {
  quantitativeChemistry: "https://link.jig.space/Xh4BxI4n4Kb",
  stoichiometry: "https://link.jig.space/LwIrKhDnrMb",
} as const;

export const TOPICS: Topic[] = [
  {
    id: "mole-concept",
    title: "The Mole Concept",
    description:
      "Understand the mole as a counting unit, Avogadro's number, and molar mass.",
    capsOutcomes: [
      "Define the mole and state Avogadro's number",
      "Calculate molar mass from periodic table data",
      "Convert between mass, moles, and number of particles",
    ],
    jigId: "Xh4BxI4n4Kb",
    jigUrl: JIG_LINKS.quantitativeChemistry,
    subtopics: ["avogadro", "molar-mass", "particle-count"],
    saContext:
      "Mining and agriculture in SA rely on precise mass-to-mole conversions (e.g. fertiliser dosing).",
  },
  {
    id: "stoichiometry",
    title: "Stoichiometric Calculations",
    description:
      "Balance equations and use mole ratios to predict quantities in reactions.",
    capsOutcomes: [
      "Balance chemical equations using coefficients",
      "Use mole ratios from balanced equations",
      "Perform mass-mass and mass-volume calculations",
    ],
    jigId: "LwIrKhDnrMb",
    jigUrl: JIG_LINKS.stoichiometry,
    subtopics: ["balancing", "mole-ratios", "gas-calculations"],
    saContext:
      "Industrial processes like ammonia synthesis (Haber process) depend on stoichiometric efficiency.",
  },
  {
    id: "concentration",
    title: "Concentration of Solutions",
    description:
      "Molarity, mass/volume concentration, and dilution calculations.",
    capsOutcomes: [
      "Calculate molarity (mol·dm⁻³)",
      "Convert between concentration units",
      "Apply c₁V₁ = c₂V₂ for dilutions",
    ],
    jigId: "Xh4BxI4n4Kb",
    jigUrl: JIG_LINKS.quantitativeChemistry,
    subtopics: ["molarity", "dilution", "mass-volume"],
    saContext:
      "Water treatment plants in SA monitor chlorine concentration to ensure safe drinking water.",
  },
  {
    id: "limiting-reagent",
    title: "Limiting Reagents",
    description:
      "Identify which reactant limits product formation and calculate theoretical yield.",
    capsOutcomes: [
      "Determine the limiting reagent in a reaction",
      "Calculate theoretical yield",
      "Explain excess reagent conceptually",
    ],
    jigId: "LwIrKhDnrMb",
    jigUrl: JIG_LINKS.stoichiometry,
    subtopics: ["identification", "theoretical-yield", "excess"],
    saContext:
      "Fertiliser production must optimise reactant ratios to minimise waste and cost.",
  },
  {
    id: "percentage-yield",
    title: "Percentage Yield & Purity",
    description:
      "Compare actual vs theoretical yield; understand sources of loss.",
    capsOutcomes: [
      "Calculate percentage yield",
      "Explain why actual yield < theoretical yield",
      "Apply percentage purity in mining contexts",
    ],
    jigId: "LwIrKhDnrMb",
    jigUrl: JIG_LINKS.stoichiometry,
    subtopics: ["yield-formula", "sources-of-loss", "purity"],
    saContext:
      "SA platinum mining reports ore purity — learners connect lab yield to industrial recovery rates.",
  },
  {
    id: "empirical-molecular",
    title: "Empirical & Molecular Formulas",
    description:
      "Derive formulas from percentage composition and molar mass data.",
    capsOutcomes: [
      "Calculate empirical formula from mass or percentage data",
      "Determine molecular formula from empirical formula and molar mass",
      "Distinguish empirical from molecular formulas",
    ],
    jigId: "Xh4BxI4n4Kb",
    jigUrl: JIG_LINKS.quantitativeChemistry,
    subtopics: ["percentage-composition", "empirical", "molecular"],
    saContext:
      "Analysing fertiliser composition helps farmers verify NPK ratios on product labels.",
  },
];

export function getTopicById(id: string): Topic | undefined {
  return TOPICS.find((t) => t.id === id);
}

export function getTopicByJigId(jigId: string): Topic | undefined {
  return TOPICS.find((t) => t.jigId === jigId);
}
