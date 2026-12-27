export type LineMode = "remove-all" | "keep-paragraphs" | "remove-empty-lines";
export type Joiner = "auto" | "none" | "space";

export type TransformOptions = {
  mode: LineMode;
  joiner: Joiner;
  /** Remove spaces, tabs and full-width spaces at the start and end of each line. */
  trimLines: boolean;
  /** Turn runs of half-width spaces into one space. */
  collapseSpaces: boolean;
};

export const DEFAULT_OPTIONS: TransformOptions = {
  mode: "remove-all",
  joiner: "auto",
  trimLines: true,
  collapseSpaces: false,
};

const EDGE_SPACE = /^[ \t\u3000]+|[ \t\u3000]+$/g;
const BLANK = /^[ \t\u3000]*$/;
// Visible ASCII (letters, digits, punctuation). Two of these meeting at a joined
// line break are English-like text, so the words need a space between them.
const ASCII_END = /[\x21-\x7E]$/;
const ASCII_START = /^[\x21-\x7E]/;

function joinPair(a: string, b: string, joiner: Joiner): string {
  if (a === "") return b;
  if (b === "") return a;
  if (joiner === "none") return a + b;
  if (joiner === "space") return `${a} ${b}`;
  return ASCII_END.test(a) && ASCII_START.test(b) ? `${a} ${b}` : a + b;
}

function joinLines(lines: string[], joiner: Joiner): string {
  return lines.reduce((acc, line) => joinPair(acc, line, joiner), "");
}

/** Remove or join line breaks the way the options ask. Pure, runs in the browser. */
export function transformText(input: string, options: TransformOptions): string {
  const normalized = input.replace(/\r\n?/g, "\n");
  let lines = normalized.split("\n");
  if (options.trimLines) lines = lines.map((l) => l.replace(EDGE_SPACE, ""));

  let out: string;
  if (options.mode === "remove-empty-lines") {
    out = lines.filter((l) => !BLANK.test(l)).join("\n");
  } else {
    const paragraphs: string[][] = [];
    let current: string[] = [];
    for (const line of lines) {
      if (BLANK.test(line)) {
        if (current.length) paragraphs.push(current);
        current = [];
      } else {
        current.push(line);
      }
    }
    if (current.length) paragraphs.push(current);
    const joined = paragraphs.map((p) => joinLines(p, options.joiner));
    out = options.mode === "keep-paragraphs" ? joined.join("\n\n") : joinLines(joined, options.joiner);
  }

  if (options.collapseSpaces) out = out.replace(/ {2,}/g, " ");
  return out;
}

export function countLineBreaks(text: string): number {
  const m = text.replace(/\r\n?/g, "\n").match(/\n/g);
  return m ? m.length : 0;
}
