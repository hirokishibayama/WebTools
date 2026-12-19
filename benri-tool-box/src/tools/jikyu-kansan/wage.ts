export type PayUnit = "hourly" | "daily" | "monthly" | "yearly";

export type WorkPattern = {
  /** Working hours per day. */
  hoursPerDay: number;
  /** Working days per month. */
  daysPerMonth: number;
  /** Bonus paid per year, counted in months of monthly pay (e.g. 2 = two months' pay). */
  bonusMonths: number;
};

export const DEFAULT_PATTERN: WorkPattern = { hoursPerDay: 8, daysPerMonth: 20, bonusMonths: 0 };

export const PAY_LABEL: Record<PayUnit, string> = {
  hourly: "時給",
  daily: "日給",
  monthly: "月給",
  yearly: "年収",
};

/**
 * Converts pay in one unit into all four units.
 * Yearly pay = monthly pay × (12 + bonus months). Hourly, daily and monthly pay are
 * the regular pay without bonuses.
 */
export function convertPay(amount: number, from: PayUnit, p: WorkPattern): Record<PayUnit, number> {
  const monthsPerYear = 12 + p.bonusMonths;
  let monthly: number;
  if (from === "hourly") monthly = amount * p.hoursPerDay * p.daysPerMonth;
  else if (from === "daily") monthly = amount * p.daysPerMonth;
  else if (from === "monthly") monthly = amount;
  else monthly = amount / monthsPerYear;
  const daily = monthly / p.daysPerMonth;
  return {
    hourly: daily / p.hoursPerDay,
    daily,
    monthly,
    yearly: monthly * monthsPerYear,
  };
}

/** Yearly working hours for the pattern. */
export function yearlyHours(p: WorkPattern): number {
  return p.hoursPerDay * p.daysPerMonth * 12;
}

export function yen(n: number): string {
  return `${Math.round(n).toLocaleString("ja-JP")}円`;
}
