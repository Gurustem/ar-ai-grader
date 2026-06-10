import type { SocraticPrompt } from "@/types";

/**
 * Socratic prompt bank — CAPS Grade 11 Quantitative Aspects of Chemical Change.
 * Organised by topic, difficulty, and common misconception type.
 */
export const QUESTION_BANK: SocraticPrompt[] = [
  // ── MOLE CONCEPT ──────────────────────────────────────────
  {
    id: "mc-001",
    topicId: "mole-concept",
    subtopic: "avogadro",
    difficulty: "foundation",
    misconception: "avogadro-significance",
    mode: "conceptual-depth",
    question:
      "What does Avogadro's number actually tell us — is it just a big number, or does it have a specific meaning in chemistry?",
    followUps: [
      "If you had 12 g of carbon-12, how many atoms would that be?",
      "Why do chemists count in moles instead of individual atoms?",
    ],
    hints: [
      "Think about why we need a 'chemist's dozen' for tiny particles.",
      "One mole of any substance contains the same number of particles — what is that number?",
      "Avogadro's number (6,02 × 10²³) links the atomic scale to measurable masses.",
    ],
    capsReference: "CAPS Gr 11: Define mole; state Avogadro's number",
  },
  {
    id: "mc-002",
    topicId: "mole-concept",
    subtopic: "molar-mass",
    difficulty: "foundation",
    misconception: "moles-vs-mass",
    mode: "open-ended",
    question:
      "Water has a molar mass of 18 g·mol⁻¹. How would you find the number of moles in 36 g of water? Walk me through your reasoning.",
    followUps: [
      "What would happen to the number of moles if you doubled the mass?",
      "Is 36 g always 2 moles of water? What assumption are you making?",
    ],
    hints: [
      "Remember: moles = mass ÷ molar mass.",
      "Check your units — grams divided by g·mol⁻¹ gives moles.",
      "n = m/M → n = 36/18 = 2 mol. Does your answer have sensible units?",
    ],
    capsReference: "CAPS Gr 11: n = m/M calculations",
  },
  {
    id: "mc-003",
    topicId: "mole-concept",
    subtopic: "particle-count",
    difficulty: "standard",
    misconception: "moles-vs-mass",
    mode: "formative-quiz",
    question:
      "How many molecules are in 0,5 mol of CO₂? Explain each step — don't just give a number.",
    followUps: [
      "How many oxygen atoms are in that same sample?",
      "Would 44 g of CO₂ contain the same number of molecules? Why or why not?",
    ],
    hints: [
      "Use N = n × Nₐ where Nₐ = 6,02 × 10²³.",
      "0,5 mol × 6,02 × 10²³ = 3,01 × 10²³ molecules.",
      "Each CO₂ has 2 O atoms, so multiply molecule count by 2 for oxygen atoms.",
    ],
    capsReference: "CAPS Gr 11: Convert between moles and number of particles",
  },
  {
    id: "mc-004",
    topicId: "mole-concept",
    subtopic: "molar-mass",
    difficulty: "standard",
    mode: "error-diagnosis",
    question:
      "A learner wrote: 'The molar mass of NaCl is 58,5 g, so 58,5 g of NaCl is 58,5 moles.' What went wrong?",
    followUps: [
      "What is the correct number of moles?",
      "How would you explain the difference between molar mass and amount of substance?",
    ],
    hints: [
      "Molar mass is measured in g·mol⁻¹ — it's a conversion factor, not the amount itself.",
      "n = m/M = 58,5/58,5 = 1 mol, not 58,5 mol.",
      "This is a classic moles-vs-mass confusion. Always use n = m/M.",
    ],
    capsReference: "CAPS Gr 11: Distinguish mass, molar mass, and moles",
  },
  {
    id: "mc-005",
    topicId: "mole-concept",
    subtopic: "avogadro",
    difficulty: "advanced",
    mode: "conceptual-depth",
    question:
      "In a SA fertiliser plant, technicians measure 2,0 × 10²⁴ nitrogen atoms. How many moles of nitrogen is that, and why does the plant care about moles rather than atom counts?",
    followUps: [
      "How would you convert that to mass of nitrogen?",
      "Why is mole-based dosing more practical at industrial scale?",
    ],
    hints: [
      "n = N/Nₐ = 2,0 × 10²⁴ / 6,02 × 10²³.",
      "n ≈ 3,3 mol of N atoms.",
      "Mass = n × M = 3,3 × 14 ≈ 46 g of nitrogen.",
    ],
    capsReference: "CAPS Gr 11: Real-world mole applications",
  },

  // ── STOICHIOMETRY ─────────────────────────────────────────
  {
    id: "st-001",
    topicId: "stoichiometry",
    subtopic: "balancing",
    difficulty: "foundation",
    misconception: "unbalanced-equation",
    mode: "open-ended",
    question:
      "Balance this equation: H₂ + O₂ → H₂O. Before you adjust coefficients, what law must be satisfied?",
    followUps: [
      "Why can't we change subscripts (e.g. H₂O to H₂O₂)?",
      "What mole ratio of H₂ to O₂ does your balanced equation show?",
    ],
    hints: [
      "Law of Conservation of Mass — atoms are neither created nor destroyed.",
      "You need 2 H₂ + O₂ → 2 H₂O for equal H and O on both sides.",
      "Only change coefficients, never subscripts. Mole ratio H₂:O₂ = 2:1.",
    ],
    capsReference: "CAPS Gr 11: Balance chemical equations",
  },
  {
    id: "st-002",
    topicId: "stoichiometry",
    subtopic: "mole-ratios",
    difficulty: "standard",
    misconception: "moles-vs-mass",
    mode: "open-ended",
    question:
      "For N₂ + 3H₂ → 2NH₃, how many moles of NH₃ form from 4 mol of H₂? Show your mole-ratio reasoning.",
    followUps: [
      "What if you started with 4 g of H₂ instead of 4 mol?",
      "Why must the equation be balanced before using mole ratios?",
    ],
    hints: [
      "From the equation: 3 mol H₂ produces 2 mol NH₃.",
      "Ratio: 4 mol H₂ × (2 NH₃/3 H₂) = 2,67 mol NH₃.",
      "Mole ratios only work with moles — convert mass to moles first if needed.",
    ],
    capsReference: "CAPS Gr 11: Mole-mole stoichiometric calculations",
  },
  {
    id: "st-003",
    topicId: "stoichiometry",
    subtopic: "mole-ratios",
    difficulty: "standard",
    misconception: "unit-conversion",
    mode: "error-diagnosis",
    question:
      "A learner calculated: '10 g of CaCO₃ gives 10 g of CO₂ from CaCO₃ → CaO + CO₂.' Identify the errors in this approach.",
    followUps: [
      "What is the correct molar mass of CaCO₃?",
      "Walk through the correct mass-mass calculation.",
    ],
    hints: [
      "You cannot assume 1 g reactant gives 1 g product — use mole ratios.",
      "M(CaCO₃) = 100 g·mol⁻¹, so 10 g = 0,1 mol. Mole ratio 1:1 gives 0,1 mol CO₂.",
      "Mass of CO₂ = 0,1 × 44 = 4,4 g, not 10 g.",
    ],
    capsReference: "CAPS Gr 11: Mass-mass calculations",
  },
  {
    id: "st-004",
    topicId: "stoichiometry",
    subtopic: "gas-calculations",
    difficulty: "advanced",
    mode: "open-ended",
    question:
      "What volume of CO₂ (at STP) forms when 5,0 g of CaCO₃ decomposes completely? (CaCO₃ → CaO + CO₂)",
    followUps: [
      "What assumption does 'at STP' allow you to make about molar volume?",
      "How would the answer change at a different temperature?",
    ],
    hints: [
      "First find moles of CaCO₃: n = 5,0/100 = 0,05 mol.",
      "1:1 ratio → 0,05 mol CO₂. At STP, 1 mol gas = 22,4 dm³.",
      "V = 0,05 × 22,4 = 1,12 dm³ of CO₂.",
    ],
    capsReference: "CAPS Gr 11: Gas volume calculations at STP",
  },
  {
    id: "st-005",
    topicId: "stoichiometry",
    subtopic: "balancing",
    difficulty: "standard",
    mode: "formative-quiz",
    question:
      "The Haber process makes ammonia: N₂ + H₂ → NH₃. Balance it, then explain why the 1:3:2 ratio matters for industrial efficiency in SA.",
    followUps: [
      "What happens if you use a 1:2 ratio of N₂ to H₂ instead?",
      "Which reactant would be in excess?",
    ],
    hints: [
      "Balanced: N₂ + 3H₂ → 2NH₃.",
      "The 1:3 ratio ensures no wasted reactants at stoichiometric conditions.",
      "Wrong ratios mean excess reactant — costly in large-scale production.",
    ],
    capsReference: "CAPS Gr 11: Industrial stoichiometry context",
  },

  // ── CONCENTRATION ─────────────────────────────────────────
  {
    id: "cn-001",
    topicId: "concentration",
    subtopic: "molarity",
    difficulty: "foundation",
    misconception: "concentration-units",
    mode: "conceptual-depth",
    question:
      "What does 0,1 mol·dm⁻³ NaCl actually mean? Describe what's in one litre of this solution.",
    followUps: [
      "How is this different from 0,1 g·dm⁻³?",
      "Why do water treatment plants use molarity for chlorine dosing?",
    ],
    hints: [
      "Molarity = moles of solute per litre of solution (not solvent).",
      "0,1 mol·dm⁻³ means 0,1 mol of NaCl dissolved per 1 dm³ of solution.",
      "Molarity allows direct comparison of particle concentrations across substances.",
    ],
    capsReference: "CAPS Gr 11: Define and calculate molarity",
  },
  {
    id: "cn-002",
    topicId: "concentration",
    subtopic: "molarity",
    difficulty: "standard",
    mode: "open-ended",
    question:
      "How many moles of NaOH are needed to make 250 cm³ of 0,2 mol·dm⁻³ solution? Show your working with units.",
    followUps: [
      "What mass of NaOH would you weigh out?",
      "Why must you use dm³, not cm³, in the molarity formula?",
    ],
    hints: [
      "Convert volume: 250 cm³ = 0,25 dm³.",
      "n = c × V = 0,2 × 0,25 = 0,05 mol.",
      "Mass = 0,05 × 40 = 2,0 g NaOH.",
    ],
    capsReference: "CAPS Gr 11: c = n/V calculations",
  },
  {
    id: "cn-003",
    topicId: "concentration",
    subtopic: "dilution",
    difficulty: "standard",
    misconception: "unit-conversion",
    mode: "open-ended",
    question:
      "You need to dilute 50 cm³ of 2,0 mol·dm⁻³ HCl to 0,5 mol·dm⁻³. What final volume is required? Use c₁V₁ = c₂V₂.",
    followUps: [
      "How much water do you add?",
      "Why can't you just 'add water until it looks right'?",
    ],
    hints: [
      "c₁V₁ = c₂V₂ → 2,0 × 0,050 = 0,5 × V₂.",
      "V₂ = 0,20 dm³ = 200 cm³.",
      "Water added = 200 − 50 = 150 cm³. Precision matters in lab and industry.",
    ],
    capsReference: "CAPS Gr 11: Dilution calculations",
  },
  {
    id: "cn-004",
    topicId: "concentration",
    subtopic: "mass-volume",
    difficulty: "advanced",
    mode: "error-diagnosis",
    question:
      "A learner says: 'A 10% solution means 10 g of solute in 100 g of water.' What's incomplete about this definition?",
    followUps: [
      "Is 10 g solute in 100 g of solution the same thing?",
      "When would mass/volume % be used instead?",
    ],
    hints: [
      "Percentage can be w/w, w/v, or v/v — specify which.",
      "10 g in 100 g water = 10 g in 110 g solution ≈ 9,1% w/w.",
      "In water treatment, w/v or mg/L concentrations are common.",
    ],
    capsReference: "CAPS Gr 11: Concentration unit conversions",
  },

  // ── LIMITING REAGENT ──────────────────────────────────────
  {
    id: "lr-001",
    topicId: "limiting-reagent",
    subtopic: "identification",
    difficulty: "foundation",
    misconception: "limiting-reagent",
    mode: "conceptual-depth",
    question:
      "You have 2 slices of bread and 5 slices of cheese for sandwiches (1 bread + 1 cheese each). What limits how many sandwiches you make? How is this like a limiting reagent?",
    followUps: [
      "What is the 'excess reagent' in this analogy?",
      "Why can't you just use the larger amount of reactant?",
    ],
    hints: [
      "Bread limits you to 2 sandwiches — it's the 'limiting reagent'.",
      "Cheese is in excess (3 slices left over).",
      "In chemistry, the limiting reagent determines maximum product.",
    ],
    capsReference: "CAPS Gr 11: Define limiting and excess reagents",
  },
  {
    id: "lr-002",
    topicId: "limiting-reagent",
    subtopic: "identification",
    difficulty: "standard",
    misconception: "limiting-reagent",
    mode: "open-ended",
    question:
      "2 Mg + O₂ → 2MgO. You have 0,5 mol Mg and 0,2 mol O₂. Which is limiting? Walk me through your method.",
    followUps: [
      "How much MgO can form?",
      "What amount of the excess reagent remains?",
    ],
    hints: [
      "Ratio needed: 2 mol Mg per 1 mol O₂.",
      "For 0,2 mol O₂ you need 0,4 mol Mg. You have 0,5 mol Mg — O₂ is limiting.",
      "0,2 mol O₂ → 0,4 mol MgO. Excess Mg = 0,5 − 0,4 = 0,1 mol.",
    ],
    capsReference: "CAPS Gr 11: Determine limiting reagent",
  },
  {
    id: "lr-003",
    topicId: "limiting-reagent",
    subtopic: "theoretical-yield",
    difficulty: "standard",
    mode: "open-ended",
    question:
      "In a SA fertiliser trial, 28 g of N₂ reacts with 6 g of H₂ (N₂ + 3H₂ → 2NH₃). Calculate the theoretical yield of NH₃ and identify the limiting reagent.",
    followUps: [
      "What assumptions are you making about reaction completion?",
      "How would impurities in the H₂ affect your result?",
    ],
    hints: [
      "n(N₂) = 28/28 = 1 mol. n(H₂) = 6/2 = 3 mol. Ratio 1:3 — both exact!",
      "Neither is limiting in this case — stoichiometric amounts.",
      "Theoretical yield = 2 mol NH₃ = 34 g.",
    ],
    capsReference: "CAPS Gr 11: Theoretical yield from limiting reagent",
  },
  {
    id: "lr-004",
    topicId: "limiting-reagent",
    subtopic: "excess",
    difficulty: "advanced",
    mode: "error-diagnosis",
    question:
      "A learner picked the reactant with the smaller mass as the limiting reagent. Why is this unreliable?",
    followUps: [
      "Give an example where the lighter reactant is in excess.",
      "What is the correct procedure?",
    ],
    hints: [
      "Limiting reagent depends on moles and mole ratio, not mass alone.",
      "Example: 1 g H₂ (0,5 mol) vs 10 g O₂ (0,31 mol) — H₂ is limiting despite lower mass.",
      "Always convert to moles, then compare to the stoichiometric ratio.",
    ],
    capsReference: "CAPS Gr 11: Limiting reagent methodology",
  },

  // ── PERCENTAGE YIELD ──────────────────────────────────────
  {
    id: "py-001",
    topicId: "percentage-yield",
    subtopic: "yield-formula",
    difficulty: "foundation",
    misconception: "yield-calculation",
    mode: "conceptual-depth",
    question:
      "A reaction gives 8 g of product when 10 g was theoretically possible. What is the percentage yield, and can yield ever exceed 100%?",
    followUps: [
      "What are three reasons actual yield is usually less than theoretical?",
      "In platinum mining, why might recovery rates be only 80–90%?",
    ],
    hints: [
      "% yield = (actual/theoretical) × 100 = (8/10) × 100 = 80%.",
      "Yield > 100% usually means impure product, measurement error, or incomplete drying.",
      "Side reactions, incomplete conversion, and product loss during isolation reduce yield.",
    ],
    capsReference: "CAPS Gr 11: Calculate percentage yield",
  },
  {
    id: "py-002",
    topicId: "percentage-yield",
    subtopic: "sources-of-loss",
    difficulty: "standard",
    mode: "open-ended",
    question:
      "Theoretical yield of CaO from 10 g CaCO₃ is 5,6 g, but you obtained 4,8 g. Calculate % yield and suggest two reasons for the loss.",
    followUps: [
      "How could you improve the yield experimentally?",
      "Would using impure CaCO₃ affect theoretical or actual yield?",
    ],
    hints: [
      "% yield = (4,8/5,6) × 100 ≈ 86%.",
      "Losses: incomplete decomposition, CaO stuck to crucible, CO₂ not fully released.",
      "Impurities reduce actual yield; theoretical is based on pure stoichiometry.",
    ],
    capsReference: "CAPS Gr 11: Explain yield discrepancies",
  },
  {
    id: "py-003",
    topicId: "percentage-yield",
    subtopic: "purity",
    difficulty: "advanced",
    mode: "open-ended",
    question:
      "A sample of 'iron ore' yields 4,0 g Fe from a 10,0 g sample (theoretical for pure Fe₂O₃ would be 6,98 g Fe). What is the % purity of the ore?",
    followUps: [
      "How does this relate to SA mining economics?",
      "What other metals might be present in the ore?",
    ],
    hints: [
      "If pure: % yield would be 100%. Actual Fe vs possible Fe from pure ore.",
      "% purity ≈ (4,0/6,98) × 100 ≈ 57% Fe content in ore.",
      "Lower purity means more ore must be processed — higher cost.",
    ],
    capsReference: "CAPS Gr 11: Percentage purity calculations",
  },

  // ── EMPIRICAL & MOLECULAR ─────────────────────────────────
  {
    id: "em-001",
    topicId: "empirical-molecular",
    subtopic: "percentage-composition",
    difficulty: "foundation",
    misconception: "empirical-formula",
    mode: "conceptual-depth",
    question:
      "A compound is 75% carbon and 25% hydrogen by mass. What does 'empirical formula' mean, and how is it different from molecular formula?",
    followUps: [
      "Could the molecular formula be CH₄? C₂H₈? How would you decide?",
      "What extra information do you need to find the molecular formula?",
    ],
    hints: [
      "Empirical = simplest whole-number ratio. Molecular = actual atoms per molecule.",
      "75:25 mass ratio → 75/12 : 25/1 = 6,25 : 25 = 1 : 4 → empirical CH₄.",
      "Molecular formula = (empirical)ₙ. Need molar mass to find n.",
    ],
    capsReference: "CAPS Gr 11: Empirical vs molecular formula",
  },
  {
    id: "em-002",
    topicId: "empirical-molecular",
    subtopic: "empirical",
    difficulty: "standard",
    mode: "open-ended",
    question:
      "Find the empirical formula of a compound containing 40,0% C, 6,7% H, and 53,3% O by mass.",
    followUps: [
      "Why do we divide by atomic mass, not just use the percentages directly?",
      "What if the ratio doesn't give whole numbers?",
    ],
    hints: [
      "Divide each % by atomic mass: C: 40/12=3,33, H: 6,7/1=6,7, O: 53,3/16=3,33.",
      "Ratio ≈ 1:2:1 → empirical formula CH₂O.",
      "If not whole numbers, multiply all by 2 or 3 to get integers.",
    ],
    capsReference: "CAPS Gr 11: Empirical formula from % composition",
  },
  {
    id: "em-003",
    topicId: "empirical-molecular",
    subtopic: "molecular",
    difficulty: "standard",
    mode: "open-ended",
    question:
      "Empirical formula of a compound is CH₂O and molar mass is 180 g·mol⁻¹. Determine the molecular formula.",
    followUps: [
      "What is the molar mass of the empirical formula unit?",
      "Could two different compounds share the same empirical formula?",
    ],
    hints: [
      "M(CH₂O) = 12 + 2 + 16 = 30 g·mol⁻¹.",
      "n = 180/30 = 6. Molecular formula = (CH₂O)₆ = C₆H₁₂O₆.",
      "Yes — glucose and fructose both have formula C₆H₁₂O₆ but different structures.",
    ],
    capsReference: "CAPS Gr 11: Molecular formula from empirical + molar mass",
  },
  {
    id: "em-004",
    topicId: "empirical-molecular",
    subtopic: "empirical",
    difficulty: "advanced",
    mode: "error-diagnosis",
    question:
      "A learner wrote the empirical formula as C₄H₁₀O₄ from percentage data, without simplifying. What step did they skip?",
    followUps: [
      "What is the correct empirical formula?",
      "Why must empirical formulas use the smallest whole-number ratio?",
    ],
    hints: [
      "Empirical formula must be in simplest ratio — divide all subscripts by their GCF.",
      "C₄H₁₀O₄ → divide by 2 → C₂H₅O₂.",
      "Molecular formula may be larger, but empirical is always simplest.",
    ],
    capsReference: "CAPS Gr 11: Simplify to empirical formula",
  },
];

/** Expand bank with generated variants for broader coverage */
const SUBTOPIC_VARIANTS: Array<{
  topicId: string;
  subtopic: string;
  templates: Array<Omit<SocraticPrompt, "id" | "topicId" | "subtopic">>;
}> = [
  {
    topicId: "mole-concept",
    subtopic: "molar-mass",
    templates: [
      {
        difficulty: "foundation",
        mode: "formative-quiz",
        question: "What is the molar mass of Ca(OH)₂? Show how you combined the atomic masses.",
        followUps: ["How many moles in 74 g?", "How many hydroxide ions in 1 mol?"],
        hints: ["Ca: 40 + 2×(16+1) = 74 g·mol⁻¹", "n = 74/74 = 1 mol", "Each formula unit has 2 OH⁻ ions"],
        capsReference: "CAPS Gr 11: Molar mass of compounds",
      },
      {
        difficulty: "standard",
        mode: "open-ended",
        question: "Convert 3,01 × 10²³ molecules of H₂O to mass in grams.",
        followUps: ["What volume would this occupy as liquid water?", "Is this the same as 0,5 mol?"],
        hints: ["n = N/Nₐ = 0,5 mol", "m = 0,5 × 18 = 9 g", "0,5 mol is correct"],
        capsReference: "CAPS Gr 11: Particle-mass conversions",
      },
    ],
  },
  {
    topicId: "stoichiometry",
    subtopic: "mole-ratios",
    templates: [
      {
        difficulty: "foundation",
        mode: "formative-quiz",
        question: "From 2H₂ + O₂ → 2H₂O, what mass of water forms from 4 g of H₂?",
        followUps: ["What volume of O₂ is needed at STP?", "Is H₂ or O₂ limiting?"],
        hints: ["n(H₂) = 4/2 = 2 mol", "2 mol H₂ → 2 mol H₂O → 36 g", "Need 1 mol O₂ = 22,4 dm³"],
        capsReference: "CAPS Gr 11: Mass-mass stoichiometry",
      },
      {
        difficulty: "advanced",
        mode: "open-ended",
        question: "A car's catalytic converter: 2CO + O₂ → 2CO₂. If 5,6 g CO reacts with excess O₂, find mass of CO₂.",
        followUps: ["Why is this reaction important for air quality in SA cities?", "What if O₂ were limiting?"],
        hints: ["n(CO) = 5,6/28 = 0,2 mol", "0,2 mol CO₂ = 8,8 g", "Converts toxic CO to CO₂"],
        capsReference: "CAPS Gr 11: Applied stoichiometry",
      },
    ],
  },
  {
    topicId: "concentration",
    subtopic: "molarity",
    templates: [
      {
        difficulty: "foundation",
        mode: "formative-quiz",
        question: "What is the molarity when 0,4 mol NaCl is dissolved to make 2 dm³ of solution?",
        followUps: ["How many ions per dm³?", "Is this the same as 0,4 mol in 2 dm³ of water?"],
        hints: ["c = n/V = 0,4/2 = 0,2 mol·dm⁻³", "NaCl → Na⁺ + Cl⁻ so 0,4 mol ions per dm³", "Solution volume ≠ water volume"],
        capsReference: "CAPS Gr 11: Basic molarity",
      },
      {
        difficulty: "standard",
        mode: "open-ended",
        question: "A water treatment plant targets 0,5 mg/L chlorine. Express this in mol·dm⁻³ (Cl₂ molar mass = 71 g·mol⁻¹).",
        followUps: ["Why might technicians use mg/L instead of molarity?", "What safety concerns apply?"],
        hints: ["0,5 mg/L = 0,5 g/dm³", "n = 0,5/71 ≈ 7,0 × 10⁻³ mol·dm⁻³", "mg/L is practical for trace concentrations"],
        capsReference: "CAPS Gr 11: Unit conversion in context",
      },
    ],
  },
  {
    topicId: "limiting-reagent",
    subtopic: "identification",
    templates: [
      {
        difficulty: "standard",
        mode: "formative-quiz",
        question: "10 g of Al reacts with 20 g of Cl₂: 2Al + 3Cl₂ → 2AlCl₃. Find the limiting reagent.",
        followUps: ["Mass of AlCl₃ formed?", "Mass of excess reagent left?"],
        hints: ["n(Al) = 10/27 = 0,37 mol", "n(Cl₂) = 20/71 = 0,28 mol", "Need 0,37×1,5 = 0,56 mol Cl₂ — Cl₂ limiting"],
        capsReference: "CAPS Gr 11: Limiting reagent by mass",
      },
    ],
  },
  {
    topicId: "percentage-yield",
    subtopic: "yield-formula",
    templates: [
      {
        difficulty: "standard",
        mode: "formative-quiz",
        question: "Theoretical yield is 15,0 g. Actual yield is 12,0 g. Calculate % yield and evaluate if this is good for a school lab.",
        followUps: ["What would 50% yield suggest?", "How do industrial yields compare?"],
        hints: ["% = (12/15)×100 = 80%", "50% suggests major losses or errors", "Industry often targets 90%+ for key processes"],
        capsReference: "CAPS Gr 11: Percentage yield evaluation",
      },
    ],
  },
  {
    topicId: "empirical-molecular",
    subtopic: "molecular",
    templates: [
      {
        difficulty: "standard",
        mode: "formative-quiz",
        question: "A fertiliser analysis shows empirical formula NH₂ and molar mass 32 g·mol⁻¹. Find the molecular formula.",
        followUps: ["What compound might this represent?", "Why is this useful for farmers?"],
        hints: ["M(NH₂) = 16 g·mol⁻¹", "n = 32/16 = 2 → N₂H₄", "Could be hydrazine or similar N₂ compound"],
        capsReference: "CAPS Gr 11: Molecular formula applications",
      },
    ],
  },
];

let variantId = 100;
for (const group of SUBTOPIC_VARIANTS) {
  for (const template of group.templates) {
    QUESTION_BANK.push({
      id: `var-${variantId++}`,
      topicId: group.topicId,
      subtopic: group.subtopic,
      ...template,
    });
  }
}

export function getPromptsForTopic(topicId: string): SocraticPrompt[] {
  return QUESTION_BANK.filter((p) => p.topicId === topicId);
}

export function getPromptById(id: string): SocraticPrompt | undefined {
  return QUESTION_BANK.find((p) => p.id === id);
}

export function getRandomPrompt(
  topicId: string,
  difficulty?: string
): SocraticPrompt | undefined {
  const pool = QUESTION_BANK.filter(
    (p) =>
      p.topicId === topicId &&
      (!difficulty || p.difficulty === difficulty)
  );
  if (pool.length === 0) return undefined;
  return pool[Math.floor(Math.random() * pool.length)];
}
