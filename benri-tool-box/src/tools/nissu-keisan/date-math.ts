const DAY_MS = 24 * 60 * 60 * 1000;
const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"];

/** Parse YYYY-MM-DD as a UTC day number so time zones never shift the result. */
export function toDayNumber(iso: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  const t = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return Number.isNaN(t) ? null : Math.round(t / DAY_MS);
}

export function fromDayNumber(n: number): string {
  return new Date(n * DAY_MS).toISOString().slice(0, 10);
}

export function weekday(iso: string): string {
  const n = toDayNumber(iso);
  if (n === null) return "";
  return WEEKDAYS[new Date(n * DAY_MS).getUTCDay()];
}

export function formatJa(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${y}年${m}月${d}日（${weekday(iso)}）`;
}

/** Days from start to end. includeStart adds the first day (初日算入). */
export function daysBetween(start: string, end: string, includeStart: boolean): number | null {
  const a = toDayNumber(start);
  const b = toDayNumber(end);
  if (a === null || b === null) return null;
  const diff = b - a;
  if (!includeStart) return diff;
  return diff >= 0 ? diff + 1 : diff - 1;
}

/** Count of weekdays (Mon-Fri) from start to end, both ends included. Holidays not excluded. */
export function weekdaysInclusive(start: string, end: string): number | null {
  let a = toDayNumber(start);
  let b = toDayNumber(end);
  if (a === null || b === null) return null;
  if (a > b) [a, b] = [b, a];
  let count = 0;
  for (let n = a; n <= b; n++) {
    const wd = new Date(n * DAY_MS).getUTCDay();
    if (wd !== 0 && wd !== 6) count++;
  }
  return count;
}

export function addDays(start: string, days: number): string | null {
  const a = toDayNumber(start);
  if (a === null || !Number.isInteger(days)) return null;
  return fromDayNumber(a + days);
}
