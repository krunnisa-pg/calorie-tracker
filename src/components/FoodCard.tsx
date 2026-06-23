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
        <p className="font-medium text-ink truncate text-sm">{entry.foodName}</p>
        <p className="text-xs text-mist mt-0.5">
          {entry.servingSize}
          {entry.quantity > 1 && (
            <span className="ml-1 text-forest font-medium">&times;{entry.quantity}</span>
          )}
        </p>
      </div>

      <div className="flex items-center gap-3 ml-3 flex-shrink-0">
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
        {/* Always visible on mobile, hover-only on desktop */}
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
