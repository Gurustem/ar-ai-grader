/**
 * Lightweight stoichiometry verification helpers for the tutor.
 * Used server-side to validate learner calculations when patterns are detected.
 */

export function parseNumber(value: string): number | null {
  const normalized = value.replace(",", ".").replace(/\s/g, "");
  const n = parseFloat(normalized);
  return Number.isFinite(n) ? n : null;
}

export function molesFromMass(massG: number, molarMass: number): number {
  return massG / molarMass;
}

export function massFromMoles(moles: number, molarMass: number): number {
  return moles * molarMass;
}

export function molarity(moles: number, volumeDm3: number): number {
  return moles / volumeDm3;
}

export function percentageYield(actual: number, theoretical: number): number {
  if (theoretical === 0) return 0;
  return (actual / theoretical) * 100;
}

export function dilutionVolume(
  c1: number,
  v1: number,
  c2: number
): number | null {
  if (c2 === 0) return null;
  return (c1 * v1) / c2;
}

/** Check if a learner's numeric answer is within tolerance */
export function isClose(
  actual: number,
  expected: number,
  tolerancePercent = 2
): boolean {
  if (expected === 0) return Math.abs(actual) < 0.001;
  return Math.abs((actual - expected) / expected) * 100 <= tolerancePercent;
}
