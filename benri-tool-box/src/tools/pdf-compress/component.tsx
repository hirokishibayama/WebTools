"use client";

import { useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import { formatBytes, formatPercent } from "@/lib/utils/format";
import { trackEvent } from "@/lib/analytics/events";
import type { ToolComponentProps } from "@/tools/types";

const STRINGS = {
  ja: {
    notPdf: "PDFファイルを選択してください。",
    failed: "PDFの処理に失敗しました。暗号化されていないPDFをお試しください。",
    drop: "PDFをドラッグ＆ドロップ、またはクリックして選択",
    local: "ファイルはブラウザ内でのみ処理され、サーバーへは送信されません",
    busy: "圧縮処理中…",
    original: "元サイズ",
    compressed: "圧縮後",
    reduction: "削減率",
    noChange: "0%（変化なし）",
    note: "※ ブラウザ内再保存による圧縮です。画像が多いPDFでは削減幅が小さい場合があります。",
    download: "圧縮PDFをダウンロード",
  },
  en: {
    notPdf: "Please choose a PDF file.",
    failed: "Could not process this PDF. Try a PDF without a password.",
    drop: "Drag and drop a PDF, or click to choose one",
    local: "Your file is processed in your browser and never uploaded",
    busy: "Compressing…",
    original: "Original",
    compressed: "Compressed",
    reduction: "Saved",
    noChange: "0% (no change)",
    note: "This re-saves the PDF in your browser. PDFs made mostly of images may shrink only a little.",
    download: "Download compressed PDF",
  },
} as const;

type Result = {
  originalName: string;
  originalSize: number;
  compressedSize: number;
  blob: Blob;
};

async function compressPdf(file: File): Promise<Result> {
  const bytes = await file.arrayBuffer();
  const src = await PDFDocument.load(bytes, { ignoreEncryption: true });
  const out = await PDFDocument.create();
  const pages = await out.copyPages(src, src.getPageIndices());
  pages.forEach((page) => out.addPage(page));

  // Re-save with object streams for modest size reduction (browser-only).
  const compressed = await out.save({ useObjectStreams: true });
  const blob = new Blob([new Uint8Array(compressed)], { type: "application/pdf" });

  return {
    originalName: file.name,
    originalSize: file.size,
    compressedSize: blob.size,
    blob,
  };
}

export default function PdfCompressTool({ locale = "ja" }: ToolComponentProps) {
  const t = STRINGS[locale];
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setError(t.notPdf);
      return;
    }

    setError(null);
    setBusy(true);
    setResult(null);
    trackEvent({ name: "tool_start", tool: "pdf-compress" });

    try {
      const next = await compressPdf(file);
      setResult(next);
      trackEvent({
        name: "tool_complete",
        tool: "pdf-compress",
        meta: {
          originalSize: next.originalSize,
          compressedSize: next.compressedSize,
        },
      });
    } catch {
      setError(t.failed);
    } finally {
      setBusy(false);
    }
  }

  function handleDownload() {
    if (!result) return;
    const url = URL.createObjectURL(result.blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = result.originalName.replace(/\.pdf$/i, "") + "-compressed.pdf";
    a.click();
    URL.revokeObjectURL(url);
    trackEvent({ name: "download_click", tool: "pdf-compress" });
  }

  const reduction =
    result && result.originalSize > 0
      ? 1 - result.compressedSize / result.originalSize
      : 0;

  return (
    <div className="space-y-5">
      <div
        className="flex cursor-pointer flex-col items-center justify-center rounded-[var(--radius)] border-2 border-dashed border-[var(--color-border)] bg-[var(--color-bg)] px-6 py-12 text-center transition hover:border-[var(--color-accent)]"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          void handleFile(e.dataTransfer.files[0]);
        }}
      >
        <p className="font-medium">{t.drop}</p>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          {t.local}
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          onChange={(e) => void handleFile(e.target.files?.[0])}
        />
      </div>

      {busy && <p className="text-sm text-[var(--color-muted)]">{t.busy}</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}

      {result && (
        <div className="space-y-4 rounded-[var(--radius)] bg-[var(--color-bg)] p-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <p className="text-xs text-[var(--color-muted)]">{t.original}</p>
              <p className="text-lg font-semibold tabular-nums">
                {formatBytes(result.originalSize)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[var(--color-muted)]">{t.compressed}</p>
              <p className="text-lg font-semibold tabular-nums text-[var(--color-accent)]">
                {formatBytes(result.compressedSize)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[var(--color-muted)]">{t.reduction}</p>
              <p className="text-lg font-semibold tabular-nums text-[var(--color-success)]">
                {reduction > 0 ? formatPercent(reduction) : t.noChange}
              </p>
            </div>
          </div>
          <p className="text-xs text-[var(--color-muted)]">
            {t.note}
          </p>
          <button
            type="button"
            onClick={handleDownload}
            className="rounded-[var(--radius)] bg-[var(--color-accent)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--color-accent-hover)]"
          >
            {t.download}
          </button>
        </div>
      )}
    </div>
  );
}
