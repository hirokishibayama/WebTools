"use client";

import { useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics/events";
import { applyDiscount, percent, rateFromPrices, toFraction, wari, yen, type RateUnit } from "./discount";

const inputClass =
  "w-full rounded-[var(--radius)] border border-[var(--color-border)] bg-white px-4 py-2.5 text-base outline-none focus:border-[var(--color-accent)] focus:ring-2 focus:ring-blue-100";

const chipClass = (active: boolean) =>
  `rounded-[var(--radius)] border px-3 py-1.5 text-sm font-medium transition ${
    active
      ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
      : "border-[var(--color-border)] bg-white text-[var(--color-text)] hover:bg-[var(--color-bg)]"
  }`;

type Mode = "price" | "rate";

const MODES: { id: Mode; label: string }[] = [
  { id: "price", label: "割引後の値段を出す" },
  { id: "rate", label: "割引率を出す" },
];

const UNIT_LABEL: Record<RateUnit, string> = { percent: "%", wari: "割" };

function parse(text: string): number | null {
  const cleaned = text.replace(/[,，\s円%％]/g, "");
  if (cleaned === "") return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

function rateOk(value: number | null, unit: RateUnit): boolean {
  if (value === null) return false;
  const f = toFraction(value, unit);
  return f >= 0 && f <= 1;
}

type ResultCell = { key: string; label: string; display: string; copyText: string };

export default function WaribikiKeisanTool() {
  const [mode, setMode] = useState<Mode>("price");
  const [original, setOriginal] = useState("");
  const [first, setFirst] = useState("");
  const [firstUnit, setFirstUnit] = useState<RateUnit>("percent");
  const [second, setSecond] = useState("");
  const [secondUnit, setSecondUnit] = useState<RateUnit>("percent");
  const [sale, setSale] = useState("");
  const [copied, setCopied] = useState<string | null>(null);
  const started = useRef(false);

  function markStarted() {
    if (!started.current) {
      started.current = true;
      trackEvent({ name: "tool_start", tool: "waribiki-keisan" });
    }
  }

  const originalValue = parse(original);
  const originalNum = originalValue ?? 0;
  const originalOk = originalValue !== null && originalNum > 0 && originalNum <= 1e12;
  const firstValue = parse(first);
  const secondValue = parse(second);
  const saleValue = parse(sale);
  const saleNum = saleValue ?? 0;

  let cells: ResultCell[] | null = null;
  let message = "";

  if (mode === "price") {
    const secondOk = second.trim() === "" || rateOk(secondValue, secondUnit);
    if (original.trim() === "" || first.trim() === "") {
      message = "元の値段と割引を入れると結果が表示されます。";
    } else if (!originalOk) {
      message = "元の値段は0より大きい数字で入力してください。";
    } else if (!rateOk(firstValue, firstUnit) || !secondOk) {
      message = "割引は0〜100%（0〜10割）の範囲で入力してください。";
    } else {
      const r = applyDiscount(
        originalNum,
        toFraction(firstValue ?? 0, firstUnit),
        second.trim() === "" ? 0 : toFraction(secondValue ?? 0, secondUnit),
      );
      cells = [
        { key: "price", label: "割引後の値段", display: yen(r.price), copyText: String(r.price) },
        { key: "off", label: "割引額", display: yen(r.off), copyText: String(r.off) },
        {
          key: "rate",
          label: "実質の割引率",
          display: `${percent(r.totalRate)}（${wari(r.totalRate)}）`,
          copyText: percent(r.totalRate).replace("%", ""),
        },
      ];
    }
  } else {
    if (original.trim() === "" || sale.trim() === "") {
      message = "元の値段と売っている値段を入れると割引率が表示されます。";
    } else if (!originalOk || saleValue === null || saleValue < 0) {
      message = "値段は0以上の数字で入力してください。";
    } else if (saleNum > originalNum) {
      message = "売っている値段が元の値段より高くなっています。数字を確かめてください。";
    } else {
      const rate = rateFromPrices(originalNum, saleNum);
      cells = [
        {
          key: "rate",
          label: "割引率",
          display: percent(rate),
          copyText: percent(rate).replace("%", ""),
        },
        { key: "wari", label: "割で言うと", display: wari(rate), copyText: wari(rate) },
        { key: "off", label: "割引額", display: yen(originalNum - saleNum), copyText: String(originalNum - saleNum) },
      ];
    }
  }

  async function copy(cell: ResultCell) {
    await navigator.clipboard.writeText(cell.copyText);
    setCopied(cell.key);
    trackEvent({ name: "copy_click", tool: "waribiki-keisan" });
    trackEvent({ name: "tool_complete", tool: "waribiki-keisan", meta: { mode } });
    setTimeout(() => setCopied(null), 1500);
  }

  function rateInput(
    label: string,
    value: string,
    setValue: (v: string) => void,
    unit: RateUnit,
    setUnit: (u: RateUnit) => void,
    placeholder: string,
  ) {
    return (
      <div className="space-y-1.5">
        <span className="text-sm font-medium">{label}</span>
        <div className="flex gap-2">
          <input
            type="text"
            inputMode="decimal"
            placeholder={placeholder}
            value={value}
            aria-label={label}
            onChange={(e) => {
              markStarted();
              setValue(e.target.value);
            }}
            className={inputClass}
          />
          <div className="flex shrink-0 gap-1" role="radiogroup" aria-label={`${label}の単位`}>
            {(["percent", "wari"] as RateUnit[]).map((u) => (
              <button
                key={u}
                type="button"
                role="radio"
                aria-checked={unit === u}
                onClick={() => setUnit(u)}
                className={chipClass(unit === u)}
              >
                {UNIT_LABEL[u]}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="計算の種類">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            role="radio"
            aria-checked={mode === m.id}
            onClick={() => setMode(m.id)}
            className={chipClass(mode === m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>

      <label className="block space-y-1.5">
        <span className="text-sm font-medium">元の値段（円）</span>
        <input
          type="text"
          inputMode="decimal"
          placeholder="例：12800"
          value={original}
          onChange={(e) => {
            markStarted();
            setOriginal(e.target.value);
          }}
          className={inputClass}
        />
      </label>

      {mode === "price" ? (
        <>
          {rateInput("割引", first, setFirst, firstUnit, setFirstUnit, "例：30")}
          {rateInput("さらに割引（あれば）", second, setSecond, secondUnit, setSecondUnit, "例：10")}
        </>
      ) : (
        <label className="block space-y-1.5">
          <span className="text-sm font-medium">売っている値段（円）</span>
          <input
            type="text"
            inputMode="decimal"
            placeholder="例：8960"
            value={sale}
            onChange={(e) => {
              markStarted();
              setSale(e.target.value);
            }}
            className={inputClass}
          />
        </label>
      )}

      <div className="grid gap-3 sm:grid-cols-3" aria-live="polite">
        {cells ? (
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
              <p className="text-2xl font-semibold tabular-nums text-[var(--color-accent)]">{cell.display}</p>
            </button>
          ))
        ) : (
          <p className="text-sm text-[var(--color-muted)] sm:col-span-3">{message}</p>
        )}
      </div>
      <p className="text-xs text-[var(--color-muted)]">
        割引後の値段は1円未満を切り捨てています。2つ目の割引は、1つ目の割引をしたあとの値段にかかるものとして計算します。
      </p>
    </div>
  );
}
