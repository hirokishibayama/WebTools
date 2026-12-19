export type RateUnit = "percent" | "wari";

/** Converts a discount entered as % or 割 into a fraction (0–1). 3割 = 30% = 0.3. */
export function toFraction(value: number, unit: RateUnit): number {
  return unit === "wari" ? value / 10 : value / 100;
}

export type DiscountResult = {
  /** Price after all discounts, before rounding. */
  exact: number;
  /** Price after all discounts, yen below 1 cut off. */
  price: number;
  /** Amount taken off, based on the rounded price. */
  off: number;
  /** Total discount as a fraction of the original price (0–1). */
  totalRate: number;
};

/**
 * Applies one discount, then an optional second discount on the already reduced price
 * (e.g. "30% off, then a further 10% off"). Fractions must be between 0 and 1.
 */
export function applyDiscount(original: number, first: number, second = 0): DiscountResult {
  const exact = original * (1 - first) * (1 - second);
  const price = Math.floor(exact + 1e-9);
  return {
    exact,
    price,
    off: original - price,
    totalRate: original > 0 ? 1 - exact / original : 0,
  };
}

/** Discount rate (0–1) from the original price and the sale price. */
export function rateFromPrices(original: number, sale: number): number {
  if (original <= 0) return 0;
  return (original - sale) / original;
}

export function yen(n: number): string {
  return `${Math.round(n).toLocaleString("ja-JP")}円`;
}

export function percent(fraction: number, digits = 1): string {
  return `${(fraction * 100).toLocaleString("ja-JP", { maximumFractionDigits: digits })}%`;
}

/** 0.25 → "2割5分". Rounded to 分 (1%). */
export function wari(fraction: number): string {
  const totalBu = Math.round(fraction * 100);
  const w = Math.floor(totalBu / 10);
  const b = totalBu % 10;
  if (w === 0) return `${b}分`;
  return b === 0 ? `${w}割` : `${w}割${b}分`;
}
