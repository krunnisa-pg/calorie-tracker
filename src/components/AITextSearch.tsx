"use client";
import { useState } from "react";
import type { AIFoodResult, AIFoodItem } from "@/lib/types";

interface Props {
  onAdd: (item: AIFoodItem) => void;
}

function Spinner() {
  return (
    <svg className="animate-spin h-4 w-4 flex-shrink-0" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
    </svg>
  );
}

export default function AITextSearch({ onAdd }: Props) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AIFoodResult | null>(null);
  const [added, setAdded] = useState<Set<number>>(new Set());

  const handleAnalyze = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    setAdded(new Set());
    try {
      const res = await fetch("/api/ai/text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description: query }),
      });
      if (!res.ok) throw new Error("Analysis failed. Please try again.");
      setResult(await res.json());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = (item: AIFoodItem, i: number) => {
    onAdd(item);
    setAdded((prev) => new Set(Array.from(prev).concat(i)));
    setTimeout(() => {
      setAdded((prev) => {
        const next = new Set(prev);
        next.delete(i);
        return next;
      });
    }, 1800);
  };

  return (
    <div>
      <div className="flex gap-2 mb-3">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAnalyze()}
          placeholder="e.g. grilled chicken with rice and salad&hellip;"
          className="flex-1 border border-stone-200 rounded-xl px-4 py-2.5 text-sm text-ink placeholder-mist focus:outline-none focus:ring-2 focus:ring-forest focus:border-transparent transition-shadow"
          disabled={loading}
        />
        <button
          onClick={handleAnalyze}
          disabled={loading || !query.trim()}
          className="bg-forest text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-forest-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center gap-2 whitespace-nowrap"
        >
          {loading && <Spinner />}
          {loading ? "Analyzing…" : "Analyze"}
        </button>
      </div>

      {loading && (
        <div className="flex items-center gap-2 text-mist text-sm py-6 justify-center">
          <Spinner />
          <span>Gemini is estimating nutrition&hellip;</span>
        </div>
      )}

      {error && (
        <div className="bg-rose-50 border border-rose-100 rounded-xl px-4 py-3 mt-2">
          <p className="text-rose-600 text-sm">{error}</p>
        </div>
      )}

      {result && (
        <div>
          <p className="text-xs text-mist mb-2.5 px-1">
            {result.description} &middot;{" "}
            <span className="font-mono tabular-nums text-forest font-medium">
              {result.totalCalories} kcal
            </span>{" "}
            total
          </p>
          <div className="flex flex-col gap-2">
            {result.items.map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between bg-ground rounded-xl px-4 py-3 border border-stone-100"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-ink">{item.name}</p>
                  <div className="flex items-center flex-wrap gap-x-1.5 gap-y-0.5 mt-1">
                    <span className="text-xs text-mist">{item.servingSize}</span>
                    <span className="text-stone-200 text-xs">·</span>
                    <span className="text-xs font-mono font-semibold text-ink tabular-nums">{item.calories}<span className="font-normal text-mist"> kcal</span></span>
                    <span className="text-stone-200 text-xs">·</span>
                    <span className="text-xs text-steel font-mono tabular-nums">{item.protein}g P</span>
                    <span className="text-stone-200 text-xs">·</span>
                    <span className="text-xs text-honey font-mono tabular-nums">{item.carbs}g C</span>
                    <span className="text-stone-200 text-xs">·</span>
                    <span className="text-xs text-rose-400 font-mono tabular-nums">{item.fat}g F</span>
                  </div>
                </div>
                <button
                  onClick={() => handleAdd(item, i)}
                  disabled={added.has(i)}
                  className={`ml-3 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap flex items-center gap-1 ${
                    added.has(i)
                      ? "bg-forest text-white cursor-default"
                      : "bg-forest-50 text-forest border border-forest-200 hover:bg-forest hover:text-white hover:border-forest"
                  }`}
                >
                  {added.has(i) ? (
                    <>
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      Added
                    </>
                  ) : (
                    "+ Add"
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
