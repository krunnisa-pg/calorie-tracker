"use client";
import type { LogEntry } from "@/lib/types";

interface Props {
  entry: LogEntry;
  onDelete: (id: number) => void;
}

export default function FoodCard({ entry, onDelete }: Props) {
  return (
    <div className="flex items-center justify-between bg-white rounded-xl shadow-sm px-4 py-3">
      <div className="flex-1 min-w-0">
        <p className="font-medium text-gray-900 truncate">{entry.foodName}</p>
        <p className="text-xs text-gray-400">
          {entry.servingSize} &middot; &times;{entry.quantity}
        </p>
      </div>
      <div className="flex items-center gap-4 ml-4">
        <div className="text-right">
          <p className="font-semibold text-gray-800">
            {Math.round(entry.calories * entry.quantity)} kcal
          </p>
          <p className="text-xs text-gray-400">
            P {Math.round(entry.protein * entry.quantity)}g &middot;{" "}
            C {Math.round(entry.carbs * entry.quantity)}g &middot;{" "}
            F {Math.round(entry.fat * entry.quantity)}g
          </p>
        </div>
        <button
          onClick={() => onDelete(entry.id)}
          className="text-gray-300 hover:text-red-400 transition-colors ml-2 text-lg leading-none"
          aria-label="Remove"
        >
          &#x2715;
        </button>
      </div>
    </div>
  );
}
