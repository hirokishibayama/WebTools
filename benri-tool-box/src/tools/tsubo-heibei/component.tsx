"use client";

import { useMemo, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics/events";
import { convert, format, UNIT_LABEL, type Unit } from "./units";

const inputClass =
  "w-full rounded-[var(--radius)] border border-[var(--color-border)] bg-white px-4 py-2.5 text-base outline-none focus:border-[var(--color-accent)] focus:ring-2 focus:ring-blue-100";

const UNITS: Unit[] = ["sqm", "tsubo", "jo"];
const QUICK_TSUBO = [1, 5, 10, 20, 30, 40, 50, 100];

export default function TsuboHeibeiTool() {
  const [unit, setUnit] = useState<Unit>("sqm");
  const [amount, setAmount] = useState("");
  const [copied, setCopied] = useState<Unit | null>(null);
  const started = useRef(false);

  const value = Number(amount.replace(/[,，\s]/g, ""));
  const valid = amount.trim() !== "" && Number.isFinite(value) && value >= 0 && value <= 1e9;
  const result = useMemo(() => (valid ? convert(value, unit) : null), [valid, value, unit]);

  async function copy(u: Unit, n: number) {
    await navigator.clipboard.writeText(format(n).replace(/,/g, ""));
    setCopied(u);
    trackEvent({ name: "copy_click", tool: "tsubo-heibei" });
    trackEvent({ name: "tool_complete", tool: "tsubo-heibei", meta: { from: unit } });
    setTimeout(() => setCopied(null), 1500);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="入力する単位">
        {UNITS.map((u) => (
          <button
            key={u}
            type="button"
            role="radio"
            aria-checked={unit === u}
            onClick={() => setUnit(u)}
            className={`rounded-[var(--radius)] border px-3 py-1.5 text-sm font-medium transition ${
              unit === u
                ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                : "border-[var(--color-border)] bg-white text-[var(--color-text)] hover:bg-[var(--color-bg)]"
            }`}
          >
            {UNIT_LABEL[u]}で入力
          </button>
        ))}
      </div>

      <label className="block space-y-1.5">
        <span className="text-sm font-medium">広さ（{UNIT_LABEL[unit]}）</span>
        <input
          type="text"
          inputMode="decimal"
          placeholder="例：60"
          value={amount}
          onChange={(e) => {
            if (!started.current) {
              started.current = true;
              trackEvent({ name: "tool_start", tool: "tsubo-heibei" });
            }
            setAmount(e.target.value);
          }}
          className={inputClass}
        />
      </label>

      <div className="grid gap-3 sm:grid-cols-3" aria-live="polite">
        {result ? (
          UNITS.map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => copy(u, result[u])}
              className="rounded-[var(--radius)] bg-[var(--color-bg)] px-4 py-3 text-left transition hover:ring-2 hover:ring-blue-100"
            >
              <p className="text-xs text-[var(--color-muted)]">
                {UNIT_LABEL[u]}
                {copied === u ? "（コピーしました）" : ""}
              </p>
              <p className="text-2xl font-semibold tabular-nums text-[var(--color-accent)]">{format(result[u])}</p>
            </button>
          ))
        ) : (
          <p className="text-sm text-[var(--color-muted)] sm:col-span-3">
            {amount.trim() === "" ? "数字を入れると換算結果が表示されます。" : "0以上の数字で入力してください。"}
          </p>
        )}
      </div>
      <p className="text-xs text-[var(--color-muted)]">
        1坪＝約3.3058㎡で計算しています。畳は不動産広告の基準の1畳＝1.62㎡で、実際の畳の大きさは地域で違います。
      </p>

      <details className="rounded-[var(--radius)] border border-[var(--color-border)] px-4 py-3">
        <summary className="cursor-pointer text-sm font-medium">坪と㎡の早見表</summary>
        <table className="mt-3 w-full text-sm tabular-nums">
          <thead>
            <tr className="text-left text-[var(--color-muted)]">
              <th className="py-1 font-medium">坪</th>
              <th className="py-1 font-medium">㎡</th>
            </tr>
          </thead>
          <tbody>
            {QUICK_TSUBO.map((t) => (
              <tr key={t} className="border-t border-[var(--color-border)]">
                <td className="py-1">{t}坪</td>
                <td className="py-1">{format(convert(t, "tsubo").sqm)}㎡</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}
