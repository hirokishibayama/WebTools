export type Rounding = "floor" | "round" | "ceil";

/** Round a non-negative fraction num/den to an integer using integer math only. */
function roundFraction(num: number, den: number, mode: Rounding): number {
  const q = Math.floor(num / den);
  const r = num - q * den;
  if (r === 0) return q;
  if (mode === "floor") return q;
  if (mode === "ceil") return q + 1;
  return r * 2 >= den ? q + 1 : q;
}

export type TaxResult = { excluded: number; tax: number; included: number };

/** Amount is tax-excluded; tax = amount × rate. */
export function fromExcluded(amount: number, ratePercent: number, mode: Rounding): TaxResult {
  const tax = roundFraction(amount * ratePercent, 100, mode);
  return { excluded: amount, tax, included: amount + tax };
}

/** Amount is tax-included; tax = amount × rate ÷ (100 + rate). */
export function fromIncluded(amount: number, ratePercent: number, mode: Rounding): TaxResult {
  const tax = roundFraction(amount * ratePercent, 100 + ratePercent, mode);
  return { excluded: amount - tax, tax, included: amount };
}
