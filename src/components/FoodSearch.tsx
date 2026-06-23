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
    <div className="bg-white rounded-2xl shadow-sm p-4 mb-6">
      <h2 className="text-lg font-semibold text-gray-700 mb-3">Add Food</h2>
      <input
        type="text"
        placeholder="Search foods&hellip;"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 mb-3"
      />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-h-72 overflow-y-auto pr-1">
        {filtered.map((food) => (
          <button
            key={food.id}
            onClick={() => onAdd(food)}
            className="text-left border border-gray-100 rounded-xl p-3 hover:border-green-400 hover:bg-green-50 transition-colors"
          >
            <p className="text-sm font-medium text-gray-800 leading-tight">{food.name}</p>
            <p className="text-xs text-gray-400 mt-0.5">{food.calories} kcal</p>
            <p className="text-xs text-gray-300">{food.servingSize}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
