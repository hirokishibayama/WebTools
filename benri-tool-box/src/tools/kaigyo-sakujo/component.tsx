"use client";

import { useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics/events";
import {
  DEFAULT_OPTIONS,
  countLineBreaks,
  transformText,
  type Joiner,
  type LineMode,
  type TransformOptions,
} from "./transform";

const areaClass =
  "w-full min-h-40 rounded-[var(--radius)] border border-[var(--color-border)] bg-white px-4 py-3 text-base leading-relaxed outline-none focus:border-[var(--color-accent)] focus:ring-2 focus:ring-blue-100";

const chipClass = (active: boolean) =>
  `rounded-[var(--radius)] border px-3 py-1.5 text-sm font-medium transition ${
    active
      ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
      : "border-[var(--color-border)] bg-white text-[var(--color-text)] hover:bg-[var(--color-bg)]"
  }`;

const MODES: { id: LineMode; label: string }[] = [
  { id: "remove-all", label: "改行をすべて削除" },
  { id: "keep-paragraphs", label: "段落の区切りは残す" },
  { id: "remove-empty-lines", label: "空行だけ削除" },
];

const JOINERS: { id: Joiner; label: string }[] = [
  { id: "auto", label: "自動（英文だけ空白を入れる）" },
  { id: "none", label: "何も入れない" },
  { id: "space", label: "空白を入れる" },
];

export default function KaigyoSakujoTool() {
  const [input, setInput] = useState("");
  const [options, setOptions] = useState<TransformOptions>(DEFAULT_OPTIONS);
  const [copied, setCopied] = useState(false);
  const started = useRef(false);

  const output = input === "" ? "" : transformText(input, options);
  const removed = Math.max(0, countLineBreaks(input) - countLineBreaks(output));

  function set<K extends keyof TransformOptions>(key: K, value: TransformOptions[K]) {
    setOptions((prev) => ({ ...prev, [key]: value }));
  }

  async function copy() {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    trackEvent({ name: "copy_click", tool: "kaigyo-sakujo" });
    trackEvent({ name: "tool_complete", tool: "kaigyo-sakujo", meta: { mode: options.mode } });
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="space-y-5">
      <label className="block space-y-1.5">
        <span className="text-sm font-medium">整えたい文章</span>
        <textarea
          value={input}
          placeholder="ここに文章を貼り付けてください"
          onChange={(e) => {
            if (!started.current) {
              started.current = true;
              trackEvent({ name: "tool_start", tool: "kaigyo-sakujo" });
            }
            setInput(e.target.value);
          }}
          className={areaClass}
        />
      </label>

      <div className="space-y-2">
        <p className="text-sm font-medium">消し方</p>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="消し方">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={options.mode === m.id}
              onClick={() => set("mode", m.id)}
              className={chipClass(options.mode === m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {options.mode !== "remove-empty-lines" && (
        <div className="space-y-2">
          <p className="text-sm font-medium">行をつなぐとき</p>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="行をつなぐとき">
            {JOINERS.map((j) => (
              <button
                key={j.id}
                type="button"
                role="radio"
                aria-checked={options.joiner === j.id}
                onClick={() => set("joiner", j.id)}
                className={chipClass(options.joiner === j.id)}
              >
                {j.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <label className="inline-flex items-center gap-2">
          <input type="checkbox" checked={options.trimLines} onChange={(e) => set("trimLines", e.target.checked)} />
          行頭・行末の空白を消す
        </label>
        <label className="inline-flex items-center gap-2">
          <input
            type="checkbox"
            checked={options.collapseSpaces}
            onChange={(e) => set("collapseSpaces", e.target.checked)}
          />
          続いた空白を1つにする
        </label>
      </div>

      <div className="space-y-1.5" aria-live="polite">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-medium">結果</span>
          {input !== "" && (
            <span className="text-xs text-[var(--color-muted)]">
              改行を{removed.toLocaleString("ja-JP")}個削除・{output.length.toLocaleString("ja-JP")}文字
            </span>
          )}
        </div>
        <textarea readOnly value={output} placeholder="ここに結果が表示されます" className={areaClass} />
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={copy}
          disabled={!output}
          className="rounded-[var(--radius)] bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-40"
        >
          {copied ? "コピーしました" : "結果をコピー"}
        </button>
        <button
          type="button"
          onClick={() => setInput("")}
          disabled={input === ""}
          className="rounded-[var(--radius)] border border-[var(--color-border)] bg-white px-4 py-2 text-sm font-medium transition hover:bg-[var(--color-bg)] disabled:opacity-40"
        >
          クリア
        </button>
      </div>

      <p className="text-xs text-[var(--color-muted)]">
        文章はお使いのブラウザの中だけで処理し、どこにも送信・保存しません。
      </p>
    </div>
  );
}
