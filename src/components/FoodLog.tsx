import type { LogEntry, MealType } from "@/lib/types";
import { MEAL_TYPES, MEAL_ICONS } from "@/lib/types";
import FoodCard from "./FoodCard";

interface Props {
  entries: LogEntry[];
  onDelete: (id: number) => void;
}

export default function FoodLog({ entries, onDelete }: Props) {
  if (entries.length === 0) {
    return (
      <section>
        <h2 className="text-xs font-semibold text-mist uppercase tracking-wider mb-3">
          Today&apos;s Log
        </h2>
        <div className="text-center py-14 bg-white rounded-2xl border border-stone-100">
          <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center mx-auto mb-3">
            <svg className="w-5 h-5 text-mist" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <p className="text-sm font-medium text-ink mb-1">Start tracking your meals</p>
          <p className="text-xs text-mist">Use the panel above to log what you&apos;ve eaten today</p>
        </div>
      </section>
    );
  }

  const groups = MEAL_TYPES.map((meal) => ({
    meal,
    items: entries.filter((e) => e.meal === meal),
  })).filter((g) => g.items.length > 0);

  // Catch any entries with unknown meal values
  const ungrouped = entries.filter((e) => !(MEAL_TYPES as string[]).includes(e.meal));

  const totalCount = entries.length;

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xs font-semibold text-mist uppercase tracking-wider">
          Today&apos;s Log
        </h2>
        <span className="text-xs font-mono text-mist tabular-nums">
          {totalCount} item{totalCount !== 1 ? "s" : ""}
        </span>
      </div>

      <div className="flex flex-col gap-5">
        {groups.map(({ meal, items }) => {
          const groupCals = items.reduce((sum, e) => sum + e.calories * e.quantity, 0);
          return (
            <div key={meal}>
              {/* Meal group header */}
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-2">
                  <span className="text-sm leading-none">{MEAL_ICONS[meal as MealType]}</span>
                  <span className="text-sm font-semibold text-ink">{meal}</span>
                  <span className="text-xs text-stone-300">
                    {items.length} item{items.length !== 1 ? "s" : ""}
                  </span>
                </div>
                <span className="font-mono text-xs font-medium text-mist tabular-nums">
                  {Math.round(groupCals)} kcal
                </span>
              </div>

              <div className="flex flex-col gap-2">
                {items.map((e) => (
                  <FoodCard key={e.id} entry={e} onDelete={onDelete} />
                ))}
              </div>
            </div>
          );
        })}

        {ungrouped.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-mist uppercase tracking-widest mb-2">Other</p>
            <div className="flex flex-col gap-2">
              {ungrouped.map((e) => (
                <FoodCard key={e.id} entry={e} onDelete={onDelete} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
