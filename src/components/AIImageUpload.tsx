"use client";
import { useState, useRef } from "react";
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

export default function AIImageUpload({ onAdd }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AIFoodResult | null>(null);
  const [added, setAdded] = useState<Set<number>>(new Set());
  const [allAdded, setAllAdded] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (f: File) => {
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setResult(null);
    setError(null);
    setAdded(new Set());
    setAllAdded(false);
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    setResult(null);
    setAdded(new Set());
    setAllAdded(false);
    try {
      const form = new FormData();
      form.append("image", file);
      const res = await fetch("/api/ai/image", { method: "POST", body: form });
      if (!res.ok) throw new Error("Image analysis failed. Please try again.");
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

  const handleAddAll = () => {
    if (!result) return;
    result.items.forEach((item) => onAdd(item));
    setAllAdded(true);
    setTimeout(() => setAllAdded(false), 2000);
  };

  const handleClear = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError(null);
    setAdded(new Set());
    setAllAdded(false);
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/heic"
        className="hidden"
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
      />

      {!preview ? (
        <button
          onClick={() => inputRef.current?.click()}
          className="w-full border-2 border-dashed border-stone-200 rounded-xl py-10 text-center hover:border-forest hover:bg-forest-50 transition-colors group"
        >
          <p className="text-3xl mb-2">📷</p>
          <p className="text-sm font-medium text-mist group-hover:text-forest transition-colors">
            Tap to upload or take a photo
          </p>
          <p className="text-xs text-stone-300 mt-1">JPEG · PNG · WebP · HEIC</p>
        </button>
      ) : (
        <div>
          <div className="relative mb-3 rounded-xl overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={preview}
              alt="Meal preview"
              className="w-full max-h-56 object-cover"
            />
            <button
              onClick={handleClear}
              className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-white rounded-full w-7 h-7 flex items-center justify-center text-sm hover:bg-black/80 transition-colors"
              aria-label="Remove image"
            >
              &#x2715;
            </button>
          </div>

          {!result && (
            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="w-full bg-forest text-white py-2.5 rounded-xl text-sm font-medium hover:bg-forest-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
            >
              {loading && <Spinner />}
              {loading ? "Analyzing photo…" : "Analyze Photo"}
            </button>
          )}
        </div>
      )}

      {loading && (
        <div className="flex items-center gap-2 text-mist text-sm py-6 justify-center">
          <Spinner />
          <span>Gemini is identifying your meal&hellip;</span>
        </div>
      )}

      {error && (
        <div className="bg-rose-50 border border-rose-100 rounded-xl px-4 py-3 mt-3">
          <p className="text-rose-600 text-sm">{error}</p>
        </div>
      )}

      {result && (
        <div className="mt-3">
          <div className="flex items-center justify-between mb-2.5 px-1">
            <p className="text-xs text-mist">
              {result.description} &middot;{" "}
              <span className="font-mono tabular-nums text-forest font-medium">
                {result.totalCalories} kcal
              </span>{" "}
              total
            </p>
            <button
              onClick={handleAddAll}
              disabled={allAdded}
              className={`text-xs font-medium px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 ${
                allAdded
                  ? "bg-forest text-white cursor-default"
                  : "bg-forest text-white hover:bg-forest-700"
              }`}
            >
              {allAdded ? (
                <>
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  All added
                </>
              ) : (
                "Add all"
              )}
            </button>
          </div>
          <div className="flex flex-col gap-2">
            {result.items.map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between bg-stone-50 rounded-xl px-4 py-3 border border-stone-100"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-ink">{item.name}</p>
                  <p className="text-xs text-mist font-mono tabular-nums mt-0.5">
                    {item.servingSize} &middot; {item.calories} kcal &middot; P{item.protein}g C{item.carbs}g F{item.fat}g
                  </p>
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
