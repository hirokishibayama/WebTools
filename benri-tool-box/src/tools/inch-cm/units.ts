/** 1 inch = 2.54 cm exactly (international inch). */
export const CM_PER_INCH = 2.54;

export type LengthUnit = "inch" | "cm";

export function toCm(value: number, unit: LengthUnit): number {
  return unit === "inch" ? value * CM_PER_INCH : value;
}

export function toInch(value: number, unit: LengthUnit): number {
  return unit === "cm" ? value / CM_PER_INCH : value;
}

export type ScreenSize = { widthCm: number; heightCm: number };

/** Width and height of a screen from its diagonal (inches) and aspect ratio. */
export function screenSize(diagonalInch: number, ratioW: number, ratioH: number): ScreenSize {
  const diagCm = diagonalInch * CM_PER_INCH;
  const hyp = Math.hypot(ratioW, ratioH);
  return { widthCm: (diagCm * ratioW) / hyp, heightCm: (diagCm * ratioH) / hyp };
}

export function fmt(n: number, digits = 2): string {
  return n.toLocaleString("ja-JP", { maximumFractionDigits: digits, minimumFractionDigits: 0 });
}
