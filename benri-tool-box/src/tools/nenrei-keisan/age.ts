export type Ymd = { y: number; m: number; d: number };

const ZODIAC = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
const ZODIAC_YOMI = ["ね", "うし", "とら", "う", "たつ", "み", "うま", "ひつじ", "さる", "とり", "いぬ", "い"];

export function parseYmd(iso: string): Ymd | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const date = new Date(Date.UTC(y, mo - 1, d));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== mo - 1 || date.getUTCDate() !== d) return null;
  return { y, m: mo, d };
}

export function isLeap(y: number): boolean {
  return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
}

function compare(a: Ymd, b: Ymd): number {
  return a.y - b.y || a.m - b.m || a.d - b.d;
}

/** The day the person turns a year older in year y. Feb 29 births use Mar 1 in common years. */
export function birthdayIn(birth: Ymd, y: number): Ymd {
  if (birth.m === 2 && birth.d === 29 && !isLeap(y)) return { y, m: 3, d: 1 };
  return { y, m: birth.m, d: birth.d };
}

/** 満年齢 on the reference date. Returns null if the reference is before the birth. */
export function fullAge(birth: Ymd, ref: Ymd): number | null {
  if (compare(ref, birth) < 0) return null;
  const passed = compare(ref, birthdayIn(birth, ref.y)) >= 0;
  return ref.y - birth.y - (passed ? 0 : 1);
}

/** 数え年: 1 at birth, plus 1 every January 1. */
export function kazoeAge(birth: Ymd, ref: Ymd): number | null {
  if (compare(ref, birth) < 0) return null;
  return ref.y - birth.y + 1;
}

function dayNumber(v: Ymd): number {
  return Math.floor(Date.UTC(v.y, v.m - 1, v.d) / 86400000);
}

/** Days until the next birthday (0 when the reference date is the birthday). */
export function daysToNextBirthday(birth: Ymd, ref: Ymd): number {
  let next = birthdayIn(birth, ref.y);
  if (compare(next, ref) < 0) next = birthdayIn(birth, ref.y + 1);
  return dayNumber(next) - dayNumber(ref);
}

export function daysLived(birth: Ymd, ref: Ymd): number {
  return dayNumber(ref) - dayNumber(birth);
}

/** 干支 (十二支) of the birth calendar year. */
export function zodiac(y: number): { kanji: string; yomi: string } {
  const i = (((y - 4) % 12) + 12) % 12;
  return { kanji: ZODIAC[i], yomi: ZODIAC_YOMI[i] };
}

/**
 * Year of entering elementary school (April). Children born from April 2 to the next April 1
 * are in the same school year.
 */
export function elementaryEntryYear(birth: Ymd): number {
  const base = birth.m > 4 || (birth.m === 4 && birth.d >= 2) ? birth.y : birth.y - 1;
  return base + 7;
}
