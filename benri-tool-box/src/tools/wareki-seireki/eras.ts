export type Era = {
  name: string;
  /** Start date in the Gregorian calendar (YYYY-MM-DD). */
  start: string;
};

/**
 * Eras from newest to oldest. Meiji 1 started on 1868-01-25 (Gregorian equivalent of
 * the lunar new year); dates before 1873-01-01 used the lunar calendar, so date-level
 * conversion is only offered from 1873 onward.
 */
export const ERAS: Era[] = [
  { name: "令和", start: "2019-05-01" },
  { name: "平成", start: "1989-01-08" },
  { name: "昭和", start: "1926-12-25" },
  { name: "大正", start: "1912-07-30" },
  { name: "明治", start: "1868-01-25" },
];

export const MIN_YEAR = 1868;
export const MIN_DATE = "1873-01-01";

function startYear(era: Era): number {
  return Number(era.start.slice(0, 4));
}

export function formatEraYear(n: number): string {
  return n === 1 ? "元年" : `${n}年`;
}

/** All era labels that apply to some part of the given Gregorian year (newest first). */
export function seirekiToWareki(year: number): { era: string; year: number; label: string }[] {
  if (!Number.isInteger(year) || year < MIN_YEAR) return [];
  const result: { era: string; year: number; label: string }[] = [];
  for (let i = 0; i < ERAS.length; i++) {
    const era = ERAS[i];
    const sy = startYear(era);
    const next = i === 0 ? undefined : ERAS[i - 1];
    // Era covers this year if it started on or before this year and the next era
    // did not start on Jan 1 of an earlier-or-same year.
    if (sy > year) continue;
    if (next) {
      const ny = startYear(next);
      if (ny < year) continue;
      if (ny === year && next.start.endsWith("-01-01")) continue;
    }
    const n = year - sy + 1;
    result.push({ era: era.name, year: n, label: `${era.name}${formatEraYear(n)}` });
  }
  return result;
}

/** Gregorian year for an era year, or null when the era never reached that year. */
export function warekiToSeireki(eraName: string, n: number): number | null {
  const idx = ERAS.findIndex((e) => e.name === eraName);
  if (idx < 0 || !Number.isInteger(n) || n < 1) return null;
  const era = ERAS[idx];
  const year = startYear(era) + n - 1;
  if (idx > 0) {
    const next = ERAS[idx - 1];
    if (year > startYear(next)) return null;
  }
  return year;
}

/** Era label for an exact date (YYYY-MM-DD), from 1873-01-01 onward. */
export function dateToWareki(iso: string): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso) || iso < MIN_DATE) return null;
  const era = ERAS.find((e) => iso >= e.start);
  if (!era) return null;
  const [y, m, d] = iso.split("-").map(Number);
  const n = y - startYear(era) + 1;
  return `${era.name}${formatEraYear(n)}${m}月${d}日`;
}
