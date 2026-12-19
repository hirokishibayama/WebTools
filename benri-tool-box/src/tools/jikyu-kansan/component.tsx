"use client";

import { useMemo, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics/events";
import { convertPay, DEFAULT_PATTERN, PAY_LABEL, yearlyHours, yen, type PayUnit } from "./wage";

const inputClass =
  "w-full rounded-[var(--radius)] border border-[var(--color-border)] bg-white px-4 py-2.5 text-base outline-none focus:border-[var(--color-accent)] focus:ring-2 focus:ring-blue-100";

const UNITS: PayUnit[] = ["hourly", "daily", "monthly", "yearly"];

const PLACEHOLDER: Record<PayUnit, string> = {
  hourly: "例：1200",
  daily: "例：9600",
  monthly: "例：250000",
  yearly: "例：4000000",
};

function parse(text: string): number | null {
  const cleaned = text.replace(/[,，\s円]/g, "");
  if (cleaned === "") return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

export default function JikyuKansanTool() {
  const [unit, setUnit] = useState<PayUnit>("hourly");
  const [amount, setAmount] = useState("");
  const [hours, setHours] = useState(String(DEFAULT_PATTERN.hoursPerDay));
  const [days, setDays] = useState(String(DEFAULT_PATTERN.daysPerMonth));
  const [bonus, setBonus] = useState(String(DEFAULT_PATTERN.bonusMonths));
  const [copied, setCopied] = useState<PayUnit | null>(null);
  const started = useRef(false);

  function markStarted() {
    if (!started.current) {
      started.current = true;
      trackEvent({ name: "tool_start", tool: "jikyu-kansan" });
    }
  }

  const amountValue = parse(amount);
  const hoursValue = parse(hours);
  const daysValue = parse(days);
  const bonusValue = parse(bonus);

  const patternOk =
    hoursValue !== null &&
    hoursValue > 0 &&
    hoursValue <= 24 &&
    daysValue !== null &&
    daysValue > 0 &&
    daysValue <= 31 &&
    bonusValue !== null &&
    bonusValue >= 0 &&
    bonusValue <= 24;
  const amountOk = amountValue !== null && amountValue > 0 && amountValue <= 1e11;

  const pattern = useMemo(
    () => ({
      hoursPerDay: hoursValue ?? DEFAULT_PATTERN.hoursPerDay,
      daysPerMonth: daysValue ?? DEFAULT_PATTERN.daysPerMonth,
      bonusMonths: bonusValue ?? DEFAULT_PATTERN.bonusMonths,
    }),
    [hoursValue, daysValue, bonusValue],
  );

  const result = useMemo(
    () => (amountOk && patternOk ? convertPay(amountValue ?? 0, unit, pattern) : null),
    [amountOk, patternOk, amountValue, unit, pattern],
  );

  let message = "";
  if (!result) {
    if (amount.trim() === "") message = "金額を入れると4つの金額が表示されます。";
    else if (!amountOk) message = "金額は0より大きい数字で入力してください。";
    else message = "労働時間は1日24時間以内、勤務日数は月31日以内、ボーナスは0以上の数字で入力してください。";
  }

  async function copy(u: PayUnit, n: number) {
    await navigator.clipboard.writeText(String(Math.round(n)));
    setCopied(u);
    trackEvent({ name: "copy_click", tool: "jikyu-kansan" });
    trackEvent({ name: "tool_complete", tool: "jikyu-kansan", meta: { from: unit } });
    setTimeout(() => setCopied(null), 1500);
  }

  function smallInput(label: string, value: string, setValue: (v: string) => void, suffix: string) {
    return (
      <label className="block space-y-1.5">
        <span className="text-sm font-medium">{label}</span>
        <div className="flex items-center gap-2">
          <input
            type="text"
            inputMode="decimal"
            value={value}
            onChange={(e) => {
              markStarted();
              setValue(e.target.value);
            }}
            className={inputClass}
          />
          <span className="shrink-0 text-sm text-[var(--color-muted)]">{suffix}</span>
        </div>
      </label>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="入力する金額の種類">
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
            {PAY_LABEL[u]}で入力
          </button>
        ))}
      </div>

      <label className="block space-y-1.5">
        <span className="text-sm font-medium">{PAY_LABEL[unit]}（円）</span>
        <input
          type="text"
          inputMode="decimal"
          placeholder={PLACEHOLDER[unit]}
          value={amount}
          onChange={(e) => {
            markStarted();
            setAmount(e.target.value);
          }}
          className={inputClass}
        />
      </label>

      <div className="grid gap-3 sm:grid-cols-3">
        {smallInput("1日の労働時間", hours, setHours, "時間")}
        {smallInput("月の勤務日数", days, setDays, "日")}
        {smallInput("ボーナス", bonus, setBonus, "か月分")}
      </div>

      <div className="grid gap-3 sm:grid-cols-2" aria-live="polite">
        {result ? (
          UNITS.map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => copy(u, result[u])}
              className="rounded-[var(--radius)] bg-[var(--color-bg)] px-4 py-3 text-left transition hover:ring-2 hover:ring-blue-100"
            >
              <p className="text-xs text-[var(--color-muted)]">
                {PAY_LABEL[u]}
                {copied === u ? "（コピーしました）" : ""}
              </p>
              <p className="text-2xl font-semibold tabular-nums text-[var(--color-accent)]">{yen(result[u])}</p>
            </button>
          ))
        ) : (
          <p className="text-sm text-[var(--color-muted)] sm:col-span-2">{message}</p>
        )}
      </div>
      <p className="text-xs text-[var(--color-muted)]">
        税金や社会保険料を引く前の額面で計算しています。残業代や手当は含みません。
        {patternOk ? `この条件の年間労働時間は${Math.round(yearlyHours(pattern)).toLocaleString("ja-JP")}時間です。` : ""}
      </p>
    </div>
  );
}
