"use client";
import { useState } from "react";
import { FOODS } from "@/lib/foods";
import type { Food } from "@/lib/types";

interface Props {
  onAdd: (food: Food) => void;
}

export default function FoodSearch({ onAdd }: Props) {
  const [query, setQuery] = useState("");

  const filtered = FOODS.filter((f) =>
    f.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <div className="relative mb-3">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-mist"
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
        </svg>
        <input
          type="text"
          placeholder="Search foods&hellip;"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full border border-stone-200 rounded-xl pl-9 pr-4 py-2.5 text-sm text-ink placeholder-mist focus:outline-none focus:ring-2 focus:ring-forest focus:border-transparent transition-shadow"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-mist text-sm py-8">No foods match &ldquo;{query}&rdquo;</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-72 overflow-y-auto pr-1">
          {filtered.map((food) => (
            <button
              key={food.id}
              onClick={() => onAdd(food)}
              className="text-left border border-stone-100 rounded-xl p-3 hover:border-forest-200 hover:bg-forest-50 transition-colors group"
            >
              <p className="text-sm font-medium text-ink leading-tight group-hover:text-forest transition-colors">
                {food.name}
              </p>
              <p className="font-mono text-xs text-mist mt-1 tabular-nums">
                {food.calories} kcal
              </p>
              <p className="text-xs text-stone-300 mt-0.5">{food.servingSize}</p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
