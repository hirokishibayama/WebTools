"use client";

import { useMemo, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics/events";
import {
  ERAS,
  MIN_DATE,
  MIN_YEAR,
  dateToWareki,
  seirekiToWareki,
  warekiToSeireki,
} from "./eras";

type Mode = "to-wareki" | "to-seireki" | "date";

const MODES: { id: Mode; label: string }[] = [
  { id: "to-wareki", label: "西暦 → 和暦" },
  { id: "to-seireki", label: "和暦 → 西暦" },
  { id: "date", label: "日付で変換" },
];

const inputClass =
  "w-full rounded-[var(--radius)] border border-[var(--color-border)] bg-white px-4 py-2.5 text-base outline-none focus:border-[var(--color-accent)] focus:ring-2 focus:ring-blue-100";

function thisYear(): number {
  return new Date().getFullYear();
}

export default function WarekiSeirekiTool() {
  const [mode, setMode] = useState<Mode>("to-wareki");
  const [seireki, setSeireki] = useState(String(thisYear()));
  const [eraName, setEraName] = useState(ERAS[0].name);
  const [eraYear, setEraYear] = useState("1");
  const [date, setDate] = useState("");
  const [copied, setCopied] = useState(false);
  const started = useRef(false);

  function markStart() {
    if (!started.current) {
      started.current = true;
      trackEvent({ name: "tool_start", tool: "wareki-seireki" });
    }
  }

  const result = useMemo(() => {
    if (mode === "to-wareki") {
      const y = Number(seireki);
      if (!seireki || !Number.isInteger(y)) return null;
      if (y < MIN_YEAR) return { error: `${MIN_YEAR}年（明治元年）以降を入力してください。` };
      const labels = seirekiToWareki(y);
      return {
        main: labels.map((l) => l.label).join(" / "),
        sub: `${y}年`,
        age: thisYear() - y,
      };
    }
    if (mode === "to-seireki") {
      const n = Number(eraYear);
      if (!eraYear || !Number.isInteger(n)) return null;
      const y = warekiToSeireki(eraName, n);
      if (y === null) return { error: `${eraName}${n}年はありません。` };
      return { main: `${y}年`, sub: `${eraName}${n === 1 ? "元年" : `${n}年`}`, age: thisYear() - y };
    }
    if (!date) return null;
    const w = dateToWareki(date);
    if (!w) return { error: "1873年1月1日以降の日付を入力してください。" };
    const [y, m, d] = date.split("-").map(Number);
    return { main: w, sub: `${y}年${m}月${d}日`, age: null };
  }, [mode, seireki, eraName, eraYear, date]);

  const table = useMemo(() => {
    const now = thisYear();
    const rows: { year: number; wareki: string; age: number }[] = [];
    for (let y = now; y >= now - 100 && y >= MIN_YEAR; y--) {
      rows.push({
        year: y,
        wareki: seirekiToWareki(y)
          .map((l) => l.label)
          .join(" / "),
        age: now - y,
      });
    }
    return rows;
  }, []);

  async function handleCopy() {
    if (!result || "error" in result) return;
    await navigator.clipboard.writeText(result.main);
    setCopied(true);
    trackEvent({ name: "copy_click", tool: "wareki-seireki" });
    trackEvent({ name: "tool_complete", tool: "wareki-seireki", meta: { mode } });
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="変換の向き">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={mode === m.id}
            onClick={() => setMode(m.id)}
            className={`rounded-[var(--radius)] border px-4 py-2 text-sm font-medium transition ${
              mode === m.id
                ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                : "border-[var(--color-border)] bg-white text-[var(--color-text)] hover:bg-[var(--color-bg)]"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {mode === "to-wareki" && (
        <label className="block space-y-1.5">
          <span className="text-sm font-medium">西暦（年）</span>
          <input
            type="number"
            inputMode="numeric"
            min={MIN_YEAR}
            value={seireki}
            onChange={(e) => {
              markStart();
              setSeireki(e.target.value);
            }}
            className={inputClass}
          />
        </label>
      )}

      {mode === "to-seireki" && (
        <div className="grid grid-cols-2 gap-3">
          <label className="block space-y-1.5">
            <span className="text-sm font-medium">元号</span>
            <select
              value={eraName}
              onChange={(e) => {
                markStart();
                setEraName(e.target.value);
              }}
              className={inputClass}
            >
              {ERAS.map((e) => (
                <option key={e.name} value={e.name}>
                  {e.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block space-y-1.5">
            <span className="text-sm font-medium">年（元年は1）</span>
            <input
              type="number"
              inputMode="numeric"
              min={1}
              value={eraYear}
              onChange={(e) => {
                markStart();
                setEraYear(e.target.value);
              }}
              className={inputClass}
            />
          </label>
        </div>
      )}

      {mode === "date" && (
        <label className="block space-y-1.5">
          <span className="text-sm font-medium">日付</span>
          <input
            type="date"
            min={MIN_DATE}
            value={date}
            onChange={(e) => {
              markStart();
              setDate(e.target.value);
            }}
            className={inputClass}
          />
        </label>
      )}

      <div className="rounded-[var(--radius)] bg-[var(--color-bg)] px-4 py-4" aria-live="polite">
        {!result && <p className="text-sm text-[var(--color-muted)]">入力すると結果が表示されます。</p>}
        {result && "error" in result && <p className="text-sm text-red-600">{result.error}</p>}
        {result && !("error" in result) && (
          <div className="space-y-1">
            <p className="text-2xl font-semibold text-[var(--color-accent)]">{result.main}</p>
            <p className="text-sm text-[var(--color-muted)]">
              {result.sub}
              {result.age !== null && result.age >= 0 && `（${thisYear()}年の誕生日を迎えると満${result.age}歳）`}
            </p>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={handleCopy}
        disabled={!result || "error" in result}
        className="rounded-[var(--radius)] bg-[var(--color-accent)] px-4 py-2 text-sm font-medium text-white transition hover:bg-[var(--color-accent-hover)] disabled:cursor-not-allowed disabled:opacity-40"
      >
        {copied ? "コピーしました" : "結果をコピー"}
      </button>

      <details className="rounded-[var(--radius)] border border-[var(--color-border)] bg-white px-4 py-3">
        <summary className="cursor-pointer text-sm font-medium">和暦・西暦の早見表（過去100年）</summary>
        <div className="mt-3 max-h-80 overflow-y-auto">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-white text-left text-[var(--color-muted)]">
              <tr>
                <th className="py-1.5 pr-3 font-medium">西暦</th>
                <th className="py-1.5 pr-3 font-medium">和暦</th>
                <th className="py-1.5 font-medium">今年の誕生日以降の年齢</th>
              </tr>
            </thead>
            <tbody>
              {table.map((row) => (
                <tr key={row.year} className="border-t border-[var(--color-border)]">
                  <td className="py-1.5 pr-3 tabular-nums">{row.year}年</td>
                  <td className="py-1.5 pr-3">{row.wareki}</td>
                  <td className="py-1.5 tabular-nums">{row.age}歳</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
