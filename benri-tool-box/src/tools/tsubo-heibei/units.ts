/** 1坪 = 400/121 ㎡ (1坪 = 6尺 x 6尺, 1尺 = 10/33 m). */
export const SQM_PER_TSUBO = 400 / 121;
/** Minimum ㎡ per 畳 used in real-estate listings under the fair competition code. */
export const SQM_PER_JO_LISTING = 1.62;

export type Unit = "sqm" | "tsubo" | "jo";

export const UNIT_LABEL: Record<Unit, string> = {
  sqm: "平米（㎡）",
  tsubo: "坪",
  jo: "畳",
};

export function toSqm(value: number, unit: Unit): number {
  if (unit === "tsubo") return value * SQM_PER_TSUBO;
  if (unit === "jo") return value * SQM_PER_JO_LISTING;
  return value;
}

export function convert(value: number, from: Unit): Record<Unit, number> {
  const sqm = toSqm(value, from);
  return {
    sqm,
    tsubo: sqm / SQM_PER_TSUBO,
    jo: sqm / SQM_PER_JO_LISTING,
  };
}

export function format(n: number, digits = 2): string {
  return n.toLocaleString("ja-JP", { maximumFractionDigits: digits, minimumFractionDigits: 0 });
}
