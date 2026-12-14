"use client";

import { useMemo, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics/events";
import { addDays, daysBetween, formatJa, weekdaysInclusive } from "./date-math";

type Mode = "between" | "offset";

const inputClass =
  "w-full rounded-[var(--radius)] border border-[var(--color-border)] bg-white px-4 py-2.5 text-base outline-none focus:border-[var(--color-accent)] focus:ring-2 focus:ring-blue-100";

function todayIso(): string {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export default function NissuKeisanTool() {
  const [mode, setMode] = useState<Mode>("between");
  const [start, setStart] = useState(todayIso);
  const [end, setEnd] = useState("");
  const [includeStart, setIncludeStart] = useState(false);
  const [days, setDays] = useState("30");
  const [direction, setDirection] = useState<"after" | "before">("after");
  const started = useRef(false);

  function markStart() {
    if (!started.current) {
      started.current = true;
      trackEvent({ name: "tool_start", tool: "nissu-keisan" });
    }
  }

  const between = useMemo(() => {
    if (mode !== "between" || !start || !end) return null;
    const total = daysBetween(start, end, includeStart);
    const weekdays = weekdaysInclusive(start, end);
    if (total === null || weekdays === null) return null;
    return { total, weekdays, weeks: Math.floor(Math.abs(total) / 7), rest: Math.abs(total) % 7 };
  }, [mode, start, end, includeStart]);

  const offset = useMemo(() => {
    if (mode !== "offset" || !start) return null;
    const n = Number(days);
    if (!days || !Number.isInteger(n)) return null;
    // 初日を含める場合、開始日を1日目として数える
    const shift = includeStart ? (n > 0 ? n - 1 : 0) : n;
    const result = addDays(start, direction === "after" ? shift : -shift);
    return result;
  }, [mode, start, days, direction, includeStart]);

  function tab(id: Mode, label: string) {
    return (
      <button
        key={id}
        type="button"
        role="tab"
        aria-selected={mode === id}
        onClick={() => setMode(id)}
        className={`rounded-[var(--radius)] border px-4 py-2 text-sm font-medium transition ${
          mode === id
            ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
            : "border-[var(--color-border)] bg-white text-[var(--color-text)] hover:bg-[var(--color-bg)]"
        }`}
      >
        {label}
      </button>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="計算の種類">
        {tab("between", "期間の日数")}
        {tab("offset", "○日後・○日前")}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block space-y-1.5">
          <span className="text-sm font-medium">開始日</span>
          <input
            type="date"
            value={start}
            onChange={(e) => {
              markStart();
              setStart(e.target.value);
            }}
            className={inputClass}
          />
        </label>

        {mode === "between" ? (
          <label className="block space-y-1.5">
            <span className="text-sm font-medium">終了日</span>
            <input
              type="date"
              value={end}
              onChange={(e) => {
                markStart();
                setEnd(e.target.value);
              }}
              className={inputClass}
            />
          </label>
        ) : (
          <div className="grid grid-cols-[1fr_auto] gap-2">
            <label className="block space-y-1.5">
              <span className="text-sm font-medium">日数</span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                value={days}
                onChange={(e) => {
                  markStart();
                  setDays(e.target.value);
                }}
                className={inputClass}
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-sm font-medium">向き</span>
              <select
                value={direction}
                onChange={(e) => setDirection(e.target.value as "after" | "before")}
                className={inputClass}
              >
                <option value="after">日後</option>
                <option value="before">日前</option>
              </select>
            </label>
          </div>
        )}
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={includeStart}
          onChange={(e) => setIncludeStart(e.target.checked)}
          className="h-4 w-4"
        />
        初日を含める（開始日を1日目として数える）
      </label>

      <div className="rounded-[var(--radius)] bg-[var(--color-bg)] px-4 py-4" aria-live="polite">
        {mode === "between" &&
          (between ? (
            <div className="space-y-1">
              <p className="text-2xl font-semibold text-[var(--color-accent)]">
                {between.total.toLocaleString("ja-JP")}日
              </p>
              <p className="text-sm text-[var(--color-muted)]">
                {formatJa(start)} 〜 {formatJa(end)}
                <br />
                {between.weeks}週と{between.rest}日 ／ 平日（月〜金、両端を含む）{between.weekdays}日
              </p>
            </div>
          ) : (
            <p className="text-sm text-[var(--color-muted)]">開始日と終了日を入れると日数が表示されます。</p>
          ))}

        {mode === "offset" &&
          (offset ? (
            <div className="space-y-1">
              <p className="text-2xl font-semibold text-[var(--color-accent)]">{formatJa(offset)}</p>
              <p className="text-sm text-[var(--color-muted)]">
                {formatJa(start)} の {days}
                {direction === "after" ? "日後" : "日前"}
                {includeStart && "（初日を含む）"}
              </p>
            </div>
          ) : (
            <p className="text-sm text-[var(--color-muted)]">開始日と日数を入れると日付が表示されます。</p>
          ))}
      </div>
    </div>
  );
}
