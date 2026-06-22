"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { ResultPanel } from "@/components/ResultPanel";
import { HistoryPanel } from "@/components/HistoryPanel";
import { useHistory } from "@/hooks/useHistory";
import { ArrowLeft, Loader2, RotateCcw } from "lucide-react";

export default function UserStoriesPage() {
  const [feature, setFeature] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { entries, save, remove, clear } = useHistory<string>("history:user-stories");

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && feature.trim() && !loading) {
        e.preventDefault();
        run(feature);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [feature, loading]);

  async function run(value: string) {
    setLoading(true);
    setResult("");
    setError("");

    try {
      const res = await fetch("/api/user-stories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ feature: value }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Something went wrong");
      }

      const reader = res.body!.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";
      while (true) {
        const { done, value: chunk } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(chunk, { stream: true });
        setResult(accumulated);
      }

      save(value, accumulated);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    run(feature);
  }

  function handleLoad(entry: { input: string; result: string }) {
    setFeature(entry.input);
    setResult(entry.result);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-zinc-950">
      <Header />

      <main className="flex-1 px-6 py-10">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-zinc-400 dark:text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors mb-8"
          >
            <ArrowLeft size={12} />
            All tools
          </Link>

          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight mb-1.5">
              User Story Generator
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Describe a feature and get backlog-ready user stories with acceptance criteria.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mb-8">
            <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide mb-2">
              Feature description
            </label>
            <textarea
              className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent resize-none transition-shadow"
              rows={5}
              placeholder="e.g. A notification system that alerts users when a teammate comments on their task, with in-app and email options..."
              value={feature}
              onChange={(e) => setFeature(e.target.value)}
              required
            />
            <div className="mt-3 flex items-center gap-3">
              <button
                type="submit"
                disabled={loading || !feature.trim()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 dark:bg-indigo-500 text-white text-sm font-medium hover:bg-indigo-700 dark:hover:bg-indigo-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                {loading && <Loader2 size={13} className="animate-spin" />}
                {loading ? "Generating…" : "Generate Stories"}
              </button>
              {result && !loading && (
                <button
                  type="button"
                  onClick={() => run(feature)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                >
                  <RotateCcw size={12} />
                  Regenerate
                </button>
              )}
              {!result && (
                <span className="text-xs text-zinc-400 dark:text-zinc-500">
                  {loading ? "Generating…" : <kbd className="font-mono">⌘↵</kbd>}
                  {!loading && " to generate"}
                </span>
              )}
            </div>
          </form>

          <HistoryPanel
            entries={entries}
            onLoad={handleLoad}
            onDelete={remove}
            onClear={clear}
            renderSummary={(input) => input}
          />

          {error && (
            <div className="rounded-lg border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 px-4 py-3 text-sm text-red-600 dark:text-red-400 mb-6">
              {error}
            </div>
          )}

          {result && (
            <ResultPanel content={result} filename="user-stories.md" streaming={loading} />
          )}
        </div>
      </main>
    </div>
  );
}
