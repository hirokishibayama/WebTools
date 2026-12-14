"use client";

import { useMemo, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics/events";
import {
  daysLived,
  daysToNextBirthday,
  elementaryEntryYear,
  fullAge,
  kazoeAge,
  parseYmd,
  zodiac,
} from "./age";

const inputClass =
  "w-full rounded-[var(--radius)] border border-[var(--color-border)] bg-white px-4 py-2.5 text-base outline-none focus:border-[var(--color-accent)] focus:ring-2 focus:ring-blue-100";

function todayIso(): string {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export default function NenreiKeisanTool() {
  const [birth, setBirth] = useState("");
  const [ref, setRef] = useState(todayIso);
  const [copied, setCopied] = useState(false);
  const started = useRef(false);

  function markStart() {
    if (!started.current) {
      started.current = true;
      trackEvent({ name: "tool_start", tool: "nenrei-keisan" });
    }
  }

  const result = useMemo(() => {
    const b = parseYmd(birth);
    const r = parseYmd(ref);
    if (!b || !r) return null;
    const age = fullAge(b, r);
    if (age === null) return { error: "基準日は生年月日より後の日付にしてください。" } as const;
    return {
      age,
      kazoe: kazoeAge(b, r) ?? 0,
      next: daysToNextBirthday(b, r),
      lived: daysLived(b, r),
      eto: zodiac(b.y),
      school: elementaryEntryYear(b),
    } as const;
  }, [birth, ref]);

  async function copyAge(age: number) {
    await navigator.clipboard.writeText(String(age));
    setCopied(true);
    trackEvent({ name: "copy_click", tool: "nenrei-keisan" });
    trackEvent({ name: "tool_complete", tool: "nenrei-keisan" });
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5">
          <span className="text-sm font-medium">生年月日</span>
          <input
            type="date"
            min="1900-01-01"
            value={birth}
            onChange={(e) => {
              markStart();
              setBirth(e.target.value);
            }}
            className={inputClass}
          />
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm font-medium">基準日（いつ時点の年齢か）</span>
          <input
            type="date"
            value={ref}
            onChange={(e) => {
              markStart();
              setRef(e.target.value);
            }}
            className={inputClass}
          />
        </label>
      </div>

      <div aria-live="polite">
        {!result && <p className="text-sm text-[var(--color-muted)]">生年月日を入れると年齢が表示されます。</p>}
        {result && "error" in result && <p className="text-sm text-red-600">{result.error}</p>}
        {result && !("error" in result) && (
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => copyAge(result.age)}
              className="w-full rounded-[var(--radius)] bg-[var(--color-bg)] px-4 py-3 text-left transition hover:ring-2 hover:ring-blue-100"
            >
              <p className="text-xs text-[var(--color-muted)]">満年齢{copied ? "（コピーしました）" : ""}</p>
              <p className="text-3xl font-semibold tabular-nums text-[var(--color-accent)]">{result.age}歳</p>
            </button>
            <dl className="grid gap-3 text-sm sm:grid-cols-2">
              {[
                ["数え年", `${result.kazoe}歳`],
                ["次の誕生日まで", result.next === 0 ? "今日が誕生日です" : `あと${result.next.toLocaleString("ja-JP")}日`],
                ["生まれてからの日数", `${result.lived.toLocaleString("ja-JP")}日`],
                ["生まれ年の干支", `${result.eto.kanji}（${result.eto.yomi}）`],
                ["小学校の入学", `${result.school}年4月`],
              ].map(([k, v]) => (
                <div key={k} className="rounded-[var(--radius)] border border-[var(--color-border)] px-4 py-2.5">
                  <dt className="text-xs text-[var(--color-muted)]">{k}</dt>
                  <dd className="font-medium tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </div>
  );
}
