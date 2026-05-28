"use client";

import { useState } from "react";
import Link from "next/link";
import MarkdownOutput from "@/components/MarkdownOutput";

export default function CompetitiveAnalysisPage() {
  const [product, setProduct] = useState("");
  const [competitors, setCompetitors] = useState(["", "", "", ""]);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function updateCompetitor(index: number, value: string) {
    const updated = [...competitors];
    updated[index] = value;
    setCompetitors(updated);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const filledCompetitors = competitors.filter((c) => c.trim());
    if (!filledCompetitors.length) {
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
        body: JSON.stringify({ product, competitors: filledCompetitors }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong");
      setResult(data.analysis);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex flex-col min-h-screen">
      <header className="border-b border-gray-200 bg-white px-6 py-4">
        <div className="max-w-3xl mx-auto flex items-center gap-4">
          <Link href="/" className="text-sm text-gray-500 hover:text-gray-800 transition-colors">
            ← Back
          </Link>
          <div className="h-4 w-px bg-gray-300" />
          <span className="text-sm font-medium text-gray-900">🔍 Competitive Analysis</span>
        </div>
      </header>

      <div className="flex-1 px-6 py-10">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Competitive Analysis</h1>
            <p className="text-gray-500 text-sm">
              Describe your product and up to four competitors to get a structured comparison matrix.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-2xl p-6 mb-8 space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your product
              </label>
              <textarea
                className="w-full border border-gray-200 rounded-xl p-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent resize-none"
                rows={3}
                placeholder="e.g. Notion — an all-in-one workspace for notes, docs, wikis, and project management..."
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Competitors <span className="text-gray-400 font-normal">(up to 4)</span>
              </label>
              <div className="space-y-2">
                {competitors.map((c, i) => (
                  <input
                    key={i}
                    type="text"
                    className="w-full border border-gray-200 rounded-xl p-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                    placeholder={`Competitor ${i + 1} (e.g. Confluence)`}
                    value={c}
                    onChange={(e) => updateCompetitor(i, e.target.value)}
                  />
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !product.trim()}
              className="px-5 py-2.5 bg-orange-600 text-white text-sm font-medium rounded-xl hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? "Analyzing…" : "Analyze Competitors"}
            </button>
          </form>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm mb-6">
              {error}
            </div>
          )}

          {loading && (
            <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center text-sm text-gray-400">
              <div className="animate-pulse">Analyzing the competitive landscape…</div>
            </div>
          )}

          {result && !loading && (
            <div className="bg-white border border-gray-200 rounded-2xl p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-base font-semibold text-gray-900">Competitive Analysis</h2>
                <button
                  onClick={() => navigator.clipboard.writeText(result)}
                  className="text-xs text-gray-500 hover:text-gray-800 border border-gray-200 rounded-lg px-3 py-1.5 transition-colors"
                >
                  Copy
                </button>
              </div>
              <MarkdownOutput content={result} />
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
