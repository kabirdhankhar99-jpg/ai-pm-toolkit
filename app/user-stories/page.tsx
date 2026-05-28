"use client";

import { useState } from "react";
import Link from "next/link";
import MarkdownOutput from "@/components/MarkdownOutput";

export default function UserStoriesPage() {
  const [feature, setFeature] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResult("");
    setError("");

    try {
      const res = await fetch("/api/user-stories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ feature }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong");
      setResult(data.stories);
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
          <span className="text-sm font-medium text-gray-900">🗂️ User Story Generator</span>
        </div>
      </header>

      <div className="flex-1 px-6 py-10">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">User Story Generator</h1>
            <p className="text-gray-500 text-sm">
              Describe a feature and get a backlog-ready set of user stories with acceptance criteria.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-2xl p-6 mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Feature description
            </label>
            <textarea
              className="w-full border border-gray-200 rounded-xl p-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent resize-none"
              rows={5}
              placeholder="e.g. A notification system that alerts users when a teammate comments on their task, with in-app and email options..."
              value={feature}
              onChange={(e) => setFeature(e.target.value)}
              required
            />
            <button
              type="submit"
              disabled={loading || !feature.trim()}
              className="mt-4 px-5 py-2.5 bg-emerald-600 text-white text-sm font-medium rounded-xl hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? "Generating…" : "Generate Stories"}
            </button>
          </form>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm mb-6">
              {error}
            </div>
          )}

          {loading && (
            <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center text-sm text-gray-400">
              <div className="animate-pulse">Generating your user stories…</div>
            </div>
          )}

          {result && !loading && (
            <div className="bg-white border border-gray-200 rounded-2xl p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-base font-semibold text-gray-900">User Stories</h2>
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
