"use client";

import { useMemo, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics/events";
import { toPassportRomaji } from "./hepburn";

const inputClass =
  "w-full rounded-[var(--radius)] border border-[var(--color-border)] bg-white px-4 py-2.5 text-base outline-none focus:border-[var(--color-accent)] focus:ring-2 focus:ring-blue-100";

export default function HebonRomajiTool() {
  const [text, setText] = useState("");
  const [keepLong, setKeepLong] = useState(false);
  const [copied, setCopied] = useState(false);
  const started = useRef(false);

  const result = useMemo(
    () => toPassportRomaji(text, { omitLongVowels: !keepLong }),
    [text, keepLong],
  );

  async function copy() {
    if (!result.romaji) return;
    await navigator.clipboard.writeText(result.romaji);
    setCopied(true);
    trackEvent({ name: "copy_click", tool: "hebon-romaji" });
    trackEvent({ name: "tool_complete", tool: "hebon-romaji", meta: { keepLong } });
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="space-y-5">
      <label className="block space-y-1.5">
        <span className="text-sm font-medium">名前の読み（ひらがな・カタカナ）</span>
        <input
          type="text"
          placeholder="例：さとう はなこ"
          value={text}
          onChange={(e) => {
            if (!started.current) {
              started.current = true;
              trackEvent({ name: "tool_start", tool: "hebon-romaji" });
            }
            setText(e.target.value);
          }}
          className={inputClass}
        />
      </label>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={keepLong} onChange={(e) => setKeepLong(e.target.checked)} />
        伸ばす音のO・Uも書く（OO・OU・UUをそのまま表記）
      </label>

      <div aria-live="polite">
        {result.romaji ? (
          <button
            type="button"
            onClick={copy}
            className="w-full rounded-[var(--radius)] bg-[var(--color-bg)] px-4 py-3 text-left transition hover:ring-2 hover:ring-blue-100"
          >
            <p className="text-xs text-[var(--color-muted)]">
              ヘボン式ローマ字{copied ? "（コピーしました）" : ""}
            </p>
            <p className="break-all text-2xl font-semibold tracking-wide text-[var(--color-accent)]">{result.romaji}</p>
          </button>
        ) : (
          <p className="text-sm text-[var(--color-muted)]">
            {text.trim() === "" ? "読みを入れるとローマ字が表示されます。" : "ひらがなかカタカナで入力してください。"}
          </p>
        )}
        {result.unknown.length > 0 && (
          <p className="mt-2 text-sm text-[var(--color-muted)]">
            変換できない文字がありました：{result.unknown.join(" ")}（漢字や記号は、かなに直して入力してください）
          </p>
        )}
      </div>
      <p className="text-xs text-[var(--color-muted)]">
        外務省が示すパスポート用のヘボン式の表とルールで変換しています。「せのお」のように最後の「お」が別の字の読みになる名前や、OHのような書き方は、機械的には決められません。申請の前に、窓口の案内で確かめてください。
      </p>
    </div>
  );
}
