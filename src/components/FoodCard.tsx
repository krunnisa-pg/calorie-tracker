"use client";
import type { LogEntry } from "@/lib/types";

interface Props {
  entry: LogEntry;
  onDelete: (id: number) => void;
}

export default function FoodCard({ entry, onDelete }: Props) {
  const p = Math.round(entry.protein * entry.quantity);
  const c = Math.round(entry.carbs * entry.quantity);
  const f = Math.round(entry.fat * entry.quantity);

  return (
    <div className="flex items-center justify-between bg-white rounded-xl border border-stone-100 px-4 py-3 group hover:border-stone-200 hover:shadow-sm transition-all">
      <div className="flex-1 min-w-0">
        <p className="font-medium text-ink truncate text-sm leading-snug">{entry.foodName}</p>
        <div className="flex items-center gap-1.5 mt-1">
          <span className="text-xs text-mist">{entry.servingSize}</span>
          {entry.quantity > 1 && (
            <span className="text-xs text-forest font-medium">&times;{entry.quantity}</span>
          )}
          <span className="text-stone-200 text-xs">·</span>
          <span className="text-xs text-steel font-mono tabular-nums">{p}g P</span>
          <span className="text-stone-200 text-xs">·</span>
          <span className="text-xs text-honey font-mono tabular-nums">{c}g C</span>
          <span className="text-stone-200 text-xs">·</span>
          <span className="text-xs text-rose-400 font-mono tabular-nums">{f}g F</span>
        </div>
      </div>

      <div className="flex items-center gap-2.5 ml-3 flex-shrink-0">
        <p className="font-mono text-sm font-semibold text-ink tabular-nums">
          {Math.round(entry.calories * entry.quantity)}
          <span className="text-xs font-normal text-mist ml-0.5">kcal</span>
        </p>
        <button
          onClick={() => onDelete(entry.id)}
          className="w-7 h-7 flex items-center justify-center rounded-full text-stone-300 hover:text-rose-400 hover:bg-rose-50 transition-colors sm:opacity-0 sm:group-hover:opacity-100"
          aria-label={`Remove ${entry.foodName}`}
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}
