"use client";

import { Clock, X } from "lucide-react";
import type { HistoryEntry } from "@/hooks/useHistory";

function formatRelativeTime(ts: number): string {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return "just now";
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  return d === 1 ? "yesterday" : `${d}d ago`;
}

interface HistoryPanelProps<T> {
  entries: HistoryEntry<T>[];
  onLoad: (entry: HistoryEntry<T>) => void;
  onDelete: (id: string) => void;
  onClear: () => void;
  renderSummary: (input: T) => string;
}

export function HistoryPanel<T>({
  entries,
  onLoad,
  onDelete,
  onClear,
  renderSummary,
}: HistoryPanelProps<T>) {
  if (!entries.length) return null;

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">
          <Clock size={11} />
          Past results
        </div>
        <button
          onClick={onClear}
          className="text-xs text-zinc-400 dark:text-zinc-600 hover:text-red-500 dark:hover:text-red-400 transition-colors"
        >
          Clear all
        </button>
      </div>

      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 overflow-hidden divide-y divide-zinc-100 dark:divide-zinc-800/80">
        {entries.map((entry) => (
          <div
            key={entry.id}
            className="flex items-center gap-3 px-4 py-3 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
          >
            <p className="flex-1 text-sm text-zinc-600 dark:text-zinc-400 truncate min-w-0">
              {renderSummary(entry.input)}
            </p>
            <span className="text-xs text-zinc-400 dark:text-zinc-600 shrink-0 tabular-nums">
              {formatRelativeTime(entry.createdAt)}
            </span>
            <button
              onClick={() => onLoad(entry)}
              className="shrink-0 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors"
            >
              Load
            </button>
            <button
              onClick={() => onDelete(entry.id)}
              aria-label="Delete"
              className="shrink-0 p-0.5 text-zinc-400 dark:text-zinc-600 hover:text-red-500 dark:hover:text-red-400 transition-colors"
            >
              <X size={12} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
