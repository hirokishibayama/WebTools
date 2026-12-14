"use client";

import { useMemo, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics/events";
import { feeForTakeHome, fromFee } from "./withholding";

const inputClass =
  "w-full rounded-[var(--radius)] border border-[var(--color-border)] bg-white px-4 py-2.5 text-base outline-none focus:border-[var(--color-accent)] focus:ring-2 focus:ring-blue-100";

type Mode = "fee" | "takeHome";

function yen(n: number): string {
  return `${n.toLocaleString("ja-JP")}円`;
}

export default function GensenChoshuTool() {
  const [mode, setMode] = useState<Mode>("fee");
  const [amount, setAmount] = useState("");
  const [taxRate, setTaxRate] = useState(10);
  const [includeTaxInBase, setIncludeTaxInBase] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const started = useRef(false);

  const value = Number(amount.replace(/[,，円\s]/g, ""));
  const valid = amount.trim() !== "" && Number.isInteger(value) && value > 0 && value <= 1e11;

  const result = useMemo(() => {
    if (!valid) return null;
    return mode === "fee"
      ? fromFee(value, taxRate, includeTaxInBase)
      : feeForTakeHome(value, taxRate, includeTaxInBase);
  }, [valid, value, mode, taxRate, includeTaxInBase]);

  async function copy(label: string, n: number) {
    await navigator.clipboard.writeText(String(n));
    setCopied(label);
    trackEvent({ name: "copy_click", tool: "gensen-choshu" });
    trackEvent({ name: "tool_complete", tool: "gensen-choshu", meta: { mode } });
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

  const rows = result
    ? [
        { label: "報酬（税抜）", value: result.fee },
        { label: `消費税（${taxRate}%）`, value: result.consumptionTax },
        { label: "源泉徴収税額", value: result.withholding },
        { label: "振込額（手取り）", value: result.takeHome },
      ]
    : [];

  return (
    <div className="space-y-5">
      {choice(mode, [
        { id: "fee", label: "報酬額から計算" },
        { id: "takeHome", label: "手取りから逆算" },
      ], (v) => setMode(v), "計算のしかた")}

      <label className="block space-y-1.5">
        <span className="text-sm font-medium">
          {mode === "fee" ? "報酬額（税抜・円）" : "受け取りたい振込額（円）"}
        </span>
        <input
          type="text"
          inputMode="numeric"
          placeholder={mode === "fee" ? "例：100000" : "例：99790"}
          value={amount}
          onChange={(e) => {
            if (!started.current) {
              started.current = true;
              trackEvent({ name: "tool_start", tool: "gensen-choshu" });
            }
            setAmount(e.target.value);
          }}
          className={inputClass}
        />
      </label>

      <div className="space-y-3">
        {choice(taxRate, [
          { id: 10, label: "消費税10%を上乗せ" },
          { id: 0, label: "消費税なし" },
        ], setTaxRate, "消費税")}
        {taxRate > 0 && (
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={includeTaxInBase}
              onChange={(e) => setIncludeTaxInBase(e.target.checked)}
            />
            消費税も含めた金額に源泉徴収する（請求書で報酬と消費税を分けていない場合）
          </label>
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-2" aria-live="polite">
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
          <p className="text-sm text-[var(--color-muted)] sm:col-span-2">
            {amount.trim() === "" ? "金額を入れると計算結果が表示されます。" : "1以上の整数で入力してください。"}
          </p>
        )}
      </div>
      {result && (
        <p className="text-xs text-[var(--color-muted)]">
          税率は100万円以下の部分が10.21%、100万円を超える部分が20.42%です。金額をクリックすると数字だけをコピーできます。
        </p>
      )}
    </div>
  );
}
