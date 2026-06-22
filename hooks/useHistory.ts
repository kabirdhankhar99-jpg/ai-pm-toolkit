"use client";

import { useState, useEffect, useCallback } from "react";

export interface HistoryEntry<T> {
  id: string;
  input: T;
  result: string;
  createdAt: number;
}

const MAX_ENTRIES = 8;

export function useHistory<T>(storageKey: string) {
  const [entries, setEntries] = useState<HistoryEntry<T>[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) setEntries(JSON.parse(raw));
    } catch {
      // ignore malformed or unavailable storage
    }
  }, [storageKey]);

  const save = useCallback(
    (input: T, result: string) => {
      const entry: HistoryEntry<T> = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        input,
        result,
        createdAt: Date.now(),
      };
      setEntries((prev) => {
        const updated = [entry, ...prev].slice(0, MAX_ENTRIES);
        try {
          localStorage.setItem(storageKey, JSON.stringify(updated));
        } catch {}
        return updated;
      });
    },
    [storageKey]
  );

  const remove = useCallback(
    (id: string) => {
      setEntries((prev) => {
        const updated = prev.filter((e) => e.id !== id);
        try {
          localStorage.setItem(storageKey, JSON.stringify(updated));
        } catch {}
        return updated;
      });
    },
    [storageKey]
  );

  const clear = useCallback(() => {
    setEntries([]);
    try {
      localStorage.removeItem(storageKey);
    } catch {}
  }, [storageKey]);

  return { entries, save, remove, clear };
}
