"use client";

import { useState } from "react";
import { Copy, Check, Download } from "lucide-react";
import MarkdownOutput from "./MarkdownOutput";

interface ResultPanelProps {
  content: string;
  filename: string;
  streaming?: boolean;
}

export function ResultPanel({ content, filename, streaming = false }: ResultPanelProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleDownload() {
    const blob = new Blob([content], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 result-panel">
      <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-100 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">
            Result
          </span>
          {streaming && (
            <span className="inline-block w-1.5 h-3.5 bg-indigo-500 dark:bg-indigo-400 rounded-sm animate-pulse" />
          )}
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={handleDownload}
            disabled={streaming}
            className="inline-flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <Download size={12} />
            Download
          </button>
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            {copied ? (
              <>
                <Check size={12} className="text-emerald-500" />
                <span className="text-emerald-500">Copied</span>
              </>
            ) : (
              <>
                <Copy size={12} />
                Copy
              </>
            )}
          </button>
        </div>
      </div>
      <div className="px-6 py-6">
        <MarkdownOutput content={content} />
      </div>
    </div>
  );
}
