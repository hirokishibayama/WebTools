/**
 * Kana → passport-style Hepburn romanization, following the table and rules published by
 * Japan's Ministry of Foreign Affairs for passports.
 */

const BASE: Record<string, string> = {
  あ: "a", い: "i", う: "u", え: "e", お: "o",
  か: "ka", き: "ki", く: "ku", け: "ke", こ: "ko",
  さ: "sa", し: "shi", す: "su", せ: "se", そ: "so",
  た: "ta", ち: "chi", つ: "tsu", て: "te", と: "to",
  な: "na", に: "ni", ぬ: "nu", ね: "ne", の: "no",
  は: "ha", ひ: "hi", ふ: "fu", へ: "he", ほ: "ho",
  ま: "ma", み: "mi", む: "mu", め: "me", も: "mo",
  や: "ya", ゆ: "yu", よ: "yo",
  ら: "ra", り: "ri", る: "ru", れ: "re", ろ: "ro",
  わ: "wa", ゐ: "i", ゑ: "e", を: "o",
  が: "ga", ぎ: "gi", ぐ: "gu", げ: "ge", ご: "go",
  ざ: "za", じ: "ji", ず: "zu", ぜ: "ze", ぞ: "zo",
  だ: "da", ぢ: "ji", づ: "zu", で: "de", ど: "do",
  ば: "ba", び: "bi", ぶ: "bu", べ: "be", ぼ: "bo",
  ぱ: "pa", ぴ: "pi", ぷ: "pu", ぺ: "pe", ぽ: "po",
  ぁ: "a", ぃ: "i", ぅ: "u", ぇ: "e", ぉ: "o",
};

const COMBO: Record<string, string> = {
  きゃ: "kya", きゅ: "kyu", きょ: "kyo",
  しゃ: "sha", しゅ: "shu", しょ: "sho",
  ちゃ: "cha", ちゅ: "chu", ちょ: "cho",
  にゃ: "nya", にゅ: "nyu", にょ: "nyo",
  ひゃ: "hya", ひゅ: "hyu", ひょ: "hyo",
  みゃ: "mya", みゅ: "myu", みょ: "myo",
  りゃ: "rya", りゅ: "ryu", りょ: "ryo",
  ぎゃ: "gya", ぎゅ: "gyu", ぎょ: "gyo",
  じゃ: "ja", じゅ: "ju", じょ: "jo",
  ぢゃ: "ja", ぢゅ: "ju", ぢょ: "jo",
  びゃ: "bya", びゅ: "byu", びょ: "byo",
  ぴゃ: "pya", ぴゅ: "pyu", ぴょ: "pyo",
  // Reference forms listed by the ministry.
  しぇ: "shie", ちぇ: "chie", てぃ: "tei", ふぁ: "fua", うぃ: "ui",
};

/** Converts full-width katakana to hiragana; other characters are kept. */
export function toHiragana(text: string): string {
  return text.replace(/[\u30a1-\u30f6]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));
}

export type ConvertOptions = {
  /** Drop the second vowel of OO, OU and UU (the passport default). */
  omitLongVowels: boolean;
};

export type ConvertResult = {
  romaji: string;
  /** Characters that could not be converted (kanji, ヴ, symbols). */
  unknown: string[];
};

function convertWord(word: string, opts: ConvertOptions, unknown: Set<string>): string {
  const kana = toHiragana(word);
  const syllables: string[] = [];
  let i = 0;
  while (i < kana.length) {
    const two = kana.slice(i, i + 2);
    const ch = kana[i];
    if (COMBO[two]) {
      syllables.push(COMBO[two]);
      i += 2;
    } else if (ch === "っ" || ch === "ん" || ch === "ー") {
      syllables.push(ch);
      i += 1;
    } else if (BASE[ch]) {
      syllables.push(BASE[ch]);
      i += 1;
    } else {
      unknown.add(ch);
      i += 1;
    }
  }

  let out = "";
  for (let k = 0; k < syllables.length; k++) {
    const s = syllables[k];
    const next = syllables.slice(k + 1).find((x) => x !== "ー") ?? "";
    if (s === "ー") continue;
    if (s === "っ") {
      if (next.startsWith("ch")) out += "t";
      else if (next && !"aiueo".includes(next[0]) && next !== "ん" && next !== "っ") out += next[0];
      continue;
    }
    if (s === "ん") {
      out += next && "bmp".includes(next[0]) ? "m" : "n";
      continue;
    }
    if (opts.omitLongVowels && out.length > 0) {
      const last = out[out.length - 1];
      if ((last === "o" && (s === "o" || s === "u")) || (last === "u" && s === "u")) continue;
    }
    out += s;
  }
  return out.toUpperCase();
}

/** Converts each space-separated word (e.g. family name and given name) separately. */
export function toPassportRomaji(text: string, opts: ConvertOptions): ConvertResult {
  const unknown = new Set<string>();
  const words = text.trim().split(/[\s\u3000]+/).filter(Boolean);
  const romaji = words.map((w) => convertWord(w, opts, unknown)).join(" ");
  return { romaji, unknown: [...unknown] };
}
