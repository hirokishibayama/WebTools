"use client";

import { useMemo, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics/events";
import { fromExcluded, fromIncluded, type Rounding } from "./tax";

const inputClass =
  "w-full rounded-[var(--radius)] border border-[var(--color-border)] bg-white px-4 py-2.5 text-base outline-none focus:border-[var(--color-accent)] focus:ring-2 focus:ring-blue-100";

const ROUNDINGS: { id: Rounding; label: string }[] = [
  { id: "floor", label: "切り捨て" },
  { id: "round", label: "四捨五入" },
  { id: "ceil", label: "切り上げ" },
];

function yen(n: number): string {
  return `${n.toLocaleString("ja-JP")}円`;
}

export default function ShohizeiKeisanTool() {
  const [amount, setAmount] = useState("");
  const [basis, setBasis] = useState<"excluded" | "included">("excluded");
  const [rate, setRate] = useState(10);
  const [rounding, setRounding] = useState<Rounding>("floor");
  const [copied, setCopied] = useState<string | null>(null);
  const started = useRef(false);

  const value = Number(amount.replace(/[,，円\s]/g, ""));
  const valid = amount.trim() !== "" && Number.isInteger(value) && value >= 0 && value <= 1e12;

  const result = useMemo(() => {
    if (!valid) return null;
    return basis === "excluded"
      ? fromExcluded(value, rate, rounding)
      : fromIncluded(value, rate, rounding);
  }, [valid, value, basis, rate, rounding]);

  async function copy(label: string, n: number) {
    await navigator.clipboard.writeText(String(n));
    setCopied(label);
    trackEvent({ name: "copy_click", tool: "shohizei-keisan" });
    trackEvent({ name: "tool_complete", tool: "shohizei-keisan", meta: { rate, basis } });
    setTimeout(() => setCopied(null), 1500);
  }

  function choice<T extends string | number>(
    current: T,
    options: { id: T; label: string }[],
    onChange: (v: T) => void,
    name: string,
  ) {
    return (
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={name}>
        {options.map((o) => (
          <button
            key={String(o.id)}
            type="button"
            role="radio"
            aria-checked={current === o.id}
            onClick={() => onChange(o.id)}
            className={`rounded-[var(--radius)] border px-3 py-1.5 text-sm font-medium transition ${
              current === o.id
                ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                : "border-[var(--color-border)] bg-white text-[var(--color-text)] hover:bg-[var(--color-bg)]"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    );
  }

  const rows: { label: string; value: number }[] = result
    ? [
        { label: "税抜", value: result.excluded },
        { label: `消費税（${rate}%）`, value: result.tax },
        { label: "税込", value: result.included },
      ]
    : [];

  return (
    <div className="space-y-5">
      <label className="block space-y-1.5">
        <span className="text-sm font-medium">金額（円）</span>
        <input
          type="text"
          inputMode="numeric"
          placeholder="例：1980"
          value={amount}
          onChange={(e) => {
            if (!started.current) {
              started.current = true;
              trackEvent({ name: "tool_start", tool: "shohizei-keisan" });
            }
            setAmount(e.target.value);
          }}
          className={inputClass}
        />
      </label>

      <div className="space-y-3">
        {choice(basis, [
          { id: "excluded", label: "入力は税抜" },
          { id: "included", label: "入力は税込" },
        ], setBasis, "入力した金額の種類")}
        {choice(rate, [
          { id: 10, label: "10%" },
          { id: 8, label: "8%（軽減税率）" },
        ], setRate, "税率")}
        {choice(rounding, ROUNDINGS, setRounding, "端数処理")}
      </div>

      <div className="grid gap-3 sm:grid-cols-3" aria-live="polite">
        {result ? (
          rows.map((row) => (
            <button
              key={row.label}
              type="button"
              onClick={() => copy(row.label, row.value)}
              className="rounded-[var(--radius)] bg-[var(--color-bg)] px-4 py-3 text-left transition hover:ring-2 hover:ring-blue-100"
            >
              <p className="text-xs text-[var(--color-muted)]">
                {row.label}
                {copied === row.label ? "（コピーしました）" : ""}
              </p>
              <p className="text-2xl font-semibold tabular-nums text-[var(--color-accent)]">{yen(row.value)}</p>
            </button>
          ))
        ) : (
          <p className="text-sm text-[var(--color-muted)] sm:col-span-3">
            {amount.trim() === "" ? "金額を入れると計算結果が表示されます。" : "0以上の整数で入力してください。"}
          </p>
        )}
      </div>
      {result && <p className="text-xs text-[var(--color-muted)]">金額をクリックすると数字だけをコピーできます。</p>}
    </div>
  );
}
