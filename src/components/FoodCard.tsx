"use client";
import type { LogEntry } from "@/lib/types";

interface Props {
  entry: LogEntry;
  onDelete: (id: number) => void;
}

export default function FoodCard({ entry, onDelete }: Props) {
  return (
    <div className="flex items-center justify-between bg-white rounded-xl border border-stone-100 px-4 py-3 group hover:border-stone-200 transition-colors">
      <div className="flex-1 min-w-0">
        <p className="font-medium text-ink truncate">{entry.foodName}</p>
        <p className="text-xs text-mist mt-0.5">
          {entry.servingSize}
          {entry.quantity > 1 && <span className="ml-1 text-forest font-medium">&times;{entry.quantity}</span>}
        </p>
      </div>

      <div className="flex items-center gap-4 ml-4">
        <div className="text-right">
          <p className="font-mono text-sm font-medium text-ink tabular-nums">
            {Math.round(entry.calories * entry.quantity)} kcal
          </p>
          <p className="text-xs text-mist font-mono tabular-nums">
            P{Math.round(entry.protein * entry.quantity)}&thinsp;
            C{Math.round(entry.carbs * entry.quantity)}&thinsp;
            F{Math.round(entry.fat * entry.quantity)}
          </p>
        </div>
        <button
          onClick={() => onDelete(entry.id)}
          className="text-stone-200 hover:text-rose-400 transition-colors opacity-0 group-hover:opacity-100 text-lg leading-none"
          aria-label="Remove"
        >
          &#x2715;
        </button>
      </div>
    </div>
  );
}
