"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { ResultPanel } from "@/components/ResultPanel";
import { HistoryPanel } from "@/components/HistoryPanel";
import { useHistory } from "@/hooks/useHistory";
import { ArrowLeft, Loader2, RotateCcw, Plus, X } from "lucide-react";

interface CompAnalysisInput {
  product: string;
  competitors: string[];
}

export default function CompetitiveAnalysisPage() {
  const [product, setProduct] = useState("");
  const [competitors, setCompetitors] = useState(["", ""]);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { entries, save, remove, clear } = useHistory<CompAnalysisInput>(
    "history:competitive-analysis"
  );

  const filledCompetitors = competitors.filter((c) => c.trim());
  const canSubmit = product.trim() && filledCompetitors.length > 0;

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && canSubmit && !loading) {
        e.preventDefault();
        run(product, competitors);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [product, competitors, loading, canSubmit]);

  function addCompetitor() {
    if (competitors.length < 6) setCompetitors((prev) => [...prev, ""]);
  }

  function removeCompetitor(index: number) {
    setCompetitors((prev) => prev.filter((_, i) => i !== index));
  }

  function updateCompetitor(index: number, value: string) {
    setCompetitors((prev) => prev.map((c, i) => (i === index ? value : c)));
  }

  async function run(productValue: string, competitorsValue: string[]) {
    const filled = competitorsValue.filter((c) => c.trim());
    if (!filled.length) {
      setError("Add at least one competitor.");
      return;
    }
    setLoading(true);
    setResult("");
    setError("");

    try {
      const res = await fetch("/api/competitive-analysis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product: productValue, competitors: filled }),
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

      save({ product: productValue, competitors: filled }, accumulated);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    run(product, competitors);
  }

  function handleLoad(entry: { input: CompAnalysisInput; result: string }) {
    setProduct(entry.input.product);
    setCompetitors(
      entry.input.competitors.length > 0 ? [...entry.input.competitors, ""] : ["", ""]
    );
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
              Competitive Analysis
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Describe your product and competitors to get a structured comparison matrix.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mb-8 space-y-6">
            <div>
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide mb-2">
                Your product
              </label>
              <textarea
                className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent resize-none transition-shadow"
                rows={3}
                placeholder="e.g. Notion — an all-in-one workspace for notes, docs, wikis, and project management..."
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                required
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">
                  Competitors
                  <span className="normal-case font-normal text-zinc-400 dark:text-zinc-500 ml-1">
                    — {filledCompetitors.length} added
                  </span>
                </label>
                {competitors.length < 6 && (
                  <button
                    type="button"
                    onClick={addCompetitor}
                    className="inline-flex items-center gap-1 text-xs text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors"
                  >
                    <Plus size={11} />
                    Add
                  </button>
                )}
              </div>
              <div className="space-y-2">
                {competitors.map((c, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <input
                      type="text"
                      className="flex-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent transition-shadow"
                      placeholder={`Competitor ${i + 1}${i > 1 ? " (optional)" : ""}`}
                      value={c}
                      onChange={(e) => updateCompetitor(i, e.target.value)}
                    />
                    {competitors.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeCompetitor(i)}
                        className="p-1.5 rounded-md text-zinc-400 dark:text-zinc-600 hover:text-zinc-700 dark:hover:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                        aria-label="Remove competitor"
                      >
                        <X size={13} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={loading || !canSubmit}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 dark:bg-indigo-500 text-white text-sm font-medium hover:bg-indigo-700 dark:hover:bg-indigo-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                {loading && <Loader2 size={13} className="animate-spin" />}
                {loading ? "Analyzing…" : "Analyze Competitors"}
              </button>
              {result && !loading && (
                <button
                  type="button"
                  onClick={() => run(product, competitors)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                >
                  <RotateCcw size={12} />
                  Regenerate
                </button>
              )}
              {!result && (
                <span className="text-xs text-zinc-400 dark:text-zinc-500">
                  {loading ? "Analyzing…" : <kbd className="font-mono">⌘↵</kbd>}
                  {!loading && " to analyze"}
                </span>
              )}
            </div>
          </form>

          <HistoryPanel
            entries={entries}
            onLoad={handleLoad}
            onDelete={remove}
            onClear={clear}
            renderSummary={(input) =>
              `${input.product.slice(0, 40)} vs. ${input.competitors.join(", ")}`
            }
          />

          {error && (
            <div className="rounded-lg border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 px-4 py-3 text-sm text-red-600 dark:text-red-400 mb-6">
              {error}
            </div>
          )}

          {result && (
            <ResultPanel
              content={result}
              filename="competitive-analysis.md"
              streaming={loading}
            />
          )}
        </div>
      </main>
    </div>
  );
}
