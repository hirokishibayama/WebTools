export const THRESHOLD = 1_000_000;
const BASE_TAX_AT_THRESHOLD = 102_100;

/**
 * Withholding on fees (原稿料・デザイン料など) paid to individuals.
 * Up to 1,000,000 yen: 10.21%. Over: (amount - 1,000,000) x 20.42% + 102,100. Fractions of a yen are dropped.
 * Uses integer math (rates in units of 1/10000).
 */
export function withholdingTax(amount: number): number {
  if (!Number.isFinite(amount) || amount <= 0) return 0;
  const a = Math.floor(amount);
  if (a <= THRESHOLD) return Math.floor((a * 1021) / 10000);
  return Math.floor(((a - THRESHOLD) * 2042) / 10000) + BASE_TAX_AT_THRESHOLD;
}

export type WithholdingResult = {
  fee: number;
  consumptionTax: number;
  base: number;
  withholding: number;
  takeHome: number;
};

/**
 * fee: 報酬額 (税抜). taxRate: 0 when no consumption tax is charged.
 * includeTaxInBase: when true, withholding is calculated on fee + consumption tax.
 */
export function fromFee(fee: number, taxRate: number, includeTaxInBase: boolean): WithholdingResult {
  const consumptionTax = Math.floor((fee * taxRate) / 100);
  const base = includeTaxInBase ? fee + consumptionTax : fee;
  const withholding = withholdingTax(base);
  return { fee, consumptionTax, base, withholding, takeHome: fee + consumptionTax - withholding };
}

/**
 * 報酬額 (税抜) for a target take-home. When several fees give exactly the target
 * (because of rounding), the largest is returned; otherwise the smallest fee above it.
 */
export function feeForTakeHome(target: number, taxRate: number, includeTaxInBase: boolean): WithholdingResult | null {
  if (!Number.isFinite(target) || target <= 0) return null;
  let lo = 0;
  let hi = Math.ceil(target * 2) + 10;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (fromFee(mid, taxRate, includeTaxInBase).takeHome >= target) hi = mid;
    else lo = mid + 1;
  }
  let fee = lo;
  if (fromFee(fee, taxRate, includeTaxInBase).takeHome === target) {
    while (fromFee(fee + 1, taxRate, includeTaxInBase).takeHome === target) fee += 1;
  }
  return fromFee(fee, taxRate, includeTaxInBase);
}
