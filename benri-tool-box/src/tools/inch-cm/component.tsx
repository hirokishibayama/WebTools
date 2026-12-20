"use client";

import { useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics/events";
import { fmt, screenSize, toCm, toInch, type LengthUnit } from "./units";

const inputClass =
  "w-full rounded-[var(--radius)] border border-[var(--color-border)] bg-white px-4 py-2.5 text-base outline-none focus:border-[var(--color-accent)] focus:ring-2 focus:ring-blue-100";

const chipClass = (active: boolean) =>
  `rounded-[var(--radius)] border px-3 py-1.5 text-sm font-medium transition ${
    active
      ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
      : "border-[var(--color-border)] bg-white text-[var(--color-text)] hover:bg-[var(--color-bg)]"
  }`;

const UNIT_LABEL: Record<LengthUnit, string> = { inch: "インチ", cm: "センチ（cm）" };

const RATIOS = [
  { id: "16:9", w: 16, h: 9, label: "16:9（テレビ・多くのモニター）" },
  { id: "16:10", w: 16, h: 10, label: "16:10（一部のノートPC）" },
  { id: "21:9", w: 21, h: 9, label: "21:9（ウルトラワイド）" },
  { id: "4:3", w: 4, h: 3, label: "4:3（古いテレビ・タブレット）" },
];

const QUICK_TV = [24, 32, 43, 50, 55, 65, 75];

type Cell = { key: string; label: string; value: string };

export default function InchCmTool() {
  const [unit, setUnit] = useState<LengthUnit>("inch");
  const [amount, setAmount] = useState("");
  const [ratioId, setRatioId] = useState("16:9");
  const [copied, setCopied] = useState<string | null>(null);
  const started = useRef(false);

  const n = Number(amount.replace(/[,，\s]/g, ""));
  const valid = amount.trim() !== "" && Number.isFinite(n) && n > 0 && n <= 1e7;
  const ratio = RATIOS.find((r) => r.id === ratioId) ?? RATIOS[0];

  let cells: Cell[] = [];
  if (valid) {
    const inch = toInch(n, unit);
    const cm = toCm(n, unit);
    cells = [
      { key: "inch", label: "インチ", value: fmt(inch) },
      { key: "cm", label: "センチ（cm）", value: fmt(cm) },
    ];
    const s = screenSize(inch, ratio.w, ratio.h);
    cells.push(
      { key: "w", label: `画面の横幅（${ratio.id}）`, value: `${fmt(s.widthCm, 1)} cm` },
      { key: "h", label: `画面の高さ（${ratio.id}）`, value: `${fmt(s.heightCm, 1)} cm` },
    );
  }

  async function copy(cell: Cell) {
    await navigator.clipboard.writeText(cell.value.replace(/[,\s]|cm/g, ""));
    setCopied(cell.key);
    trackEvent({ name: "copy_click", tool: "inch-cm" });
    trackEvent({ name: "tool_complete", tool: "inch-cm", meta: { from: unit } });
    setTimeout(() => setCopied(null), 1500);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="入力する単位">
        {(["inch", "cm"] as LengthUnit[]).map((u) => (
          <button key={u} type="button" role="radio" aria-checked={unit === u} onClick={() => setUnit(u)} className={chipClass(unit === u)}>
            {UNIT_LABEL[u]}で入力
          </button>
        ))}
      </div>

      <label className="block space-y-1.5">
        <span className="text-sm font-medium">長さ（{UNIT_LABEL[unit]}）</span>
        <input
          type="text"
          inputMode="decimal"
          placeholder={unit === "inch" ? "例：55" : "例：120"}
          value={amount}
          onChange={(e) => {
            if (!started.current) {
              started.current = true;
              trackEvent({ name: "tool_start", tool: "inch-cm" });
            }
            setAmount(e.target.value);
          }}
          className={inputClass}
        />
      </label>

      <label className="block space-y-1.5">
        <span className="text-sm font-medium">画面の比率（テレビ・モニターのとき）</span>
        <select value={ratioId} onChange={(e) => setRatioId(e.target.value)} className={inputClass}>
          {RATIOS.map((r) => (
            <option key={r.id} value={r.id}>
              {r.label}
            </option>
          ))}
        </select>
      </label>

      <div className="grid gap-3 sm:grid-cols-2" aria-live="polite">
        {valid ? (
          cells.map((cell) => (
            <button
              key={cell.key}
              type="button"
              onClick={() => copy(cell)}
              className="rounded-[var(--radius)] bg-[var(--color-bg)] px-4 py-3 text-left transition hover:ring-2 hover:ring-blue-100"
            >
              <p className="text-xs text-[var(--color-muted)]">
                {cell.label}
                {copied === cell.key ? "（コピーしました）" : ""}
              </p>
              <p className="text-2xl font-semibold tabular-nums text-[var(--color-accent)]">{cell.value}</p>
            </button>
          ))
        ) : (
          <p className="text-sm text-[var(--color-muted)] sm:col-span-2">
            {amount.trim() === "" ? "数字を入れると換算結果が表示されます。" : "0より大きい数字で入力してください。"}
          </p>
        )}
      </div>
      <p className="text-xs text-[var(--color-muted)]">
        1インチ＝2.54cmで計算しています。画面の横幅と高さは、入力した長さを画面の対角線として出した、画面部分だけの大きさです。
      </p>

      <details className="rounded-[var(--radius)] border border-[var(--color-border)] px-4 py-3">
        <summary className="cursor-pointer text-sm font-medium">テレビのサイズ早見表（16:9）</summary>
        <table className="mt-3 w-full text-sm tabular-nums">
          <thead>
            <tr className="text-left text-[var(--color-muted)]">
              <th className="py-1 font-medium">インチ</th>
              <th className="py-1 font-medium">横幅</th>
              <th className="py-1 font-medium">高さ</th>
            </tr>
          </thead>
          <tbody>
            {QUICK_TV.map((t) => {
              const s = screenSize(t, 16, 9);
              return (
                <tr key={t} className="border-t border-[var(--color-border)]">
                  <td className="py-1">{t}型</td>
                  <td className="py-1">{fmt(s.widthCm, 1)} cm</td>
                  <td className="py-1">{fmt(s.heightCm, 1)} cm</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </details>
    </div>
  );
}
