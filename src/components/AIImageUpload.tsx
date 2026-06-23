"use client";
import { useState, useRef } from "react";
import type { AIFoodResult, AIFoodItem } from "@/lib/types";

interface Props {
  onAdd: (item: AIFoodItem) => void;
}

export default function AIImageUpload({ onAdd }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AIFoodResult | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (f: File) => {
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setResult(null);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    setResult(null);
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

  const handleAddAll = () => {
    result?.items.forEach((item) => onAdd(item));
  };

  const handleClear = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError(null);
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
          className="w-full border-2 border-dashed border-gray-200 rounded-xl py-10 text-center text-gray-400 hover:border-green-400 hover:text-green-500 transition-colors"
        >
          <p className="text-3xl mb-2">&#128247;</p>
          <p className="text-sm font-medium">Tap to upload or take a photo</p>
          <p className="text-xs mt-1">JPEG, PNG, WebP, HEIC</p>
        </button>
      ) : (
        <div>
          <div className="relative mb-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={preview}
              alt="Meal preview"
              className="w-full max-h-56 object-cover rounded-xl"
            />
            <button
              onClick={handleClear}
              className="absolute top-2 right-2 bg-black/50 text-white rounded-full w-7 h-7 flex items-center justify-center text-sm hover:bg-black/70 transition-colors"
              aria-label="Remove image"
            >
              &#x2715;
            </button>
          </div>

          {!result && (
            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="w-full bg-green-500 text-white py-2 rounded-xl text-sm font-medium hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? "Analyzing…" : "Analyze Photo"}
            </button>
          )}
        </div>
      )}

      {loading && (
        <div className="flex items-center gap-2 text-gray-400 text-sm py-4 justify-center">
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
          </svg>
          Gemini is analyzing your meal&hellip;
        </div>
      )}

      {error && (
        <p className="text-red-500 text-sm bg-red-50 rounded-xl px-4 py-3 mt-3">{error}</p>
      )}

      {result && (
        <div className="mt-3">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs text-gray-400">
              {result.description} &middot; {result.totalCalories} kcal total
            </p>
            <button
              onClick={handleAddAll}
              className="text-xs bg-green-500 text-white px-3 py-1.5 rounded-lg hover:bg-green-600 transition-colors"
            >
              Add all
            </button>
          </div>
          <div className="flex flex-col gap-2">
            {result.items.map((item, i) => (
              <div key={i} className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3">
                <div>
                  <p className="text-sm font-medium text-gray-800">{item.name}</p>
                  <p className="text-xs text-gray-400">
                    {item.servingSize} &middot; {item.calories} kcal &middot; P {item.protein}g &middot; C {item.carbs}g &middot; F {item.fat}g
                  </p>
                </div>
                <button
                  onClick={() => onAdd(item)}
                  className="ml-4 bg-green-100 text-green-700 text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-green-200 transition-colors"
                >
                  + Add
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
