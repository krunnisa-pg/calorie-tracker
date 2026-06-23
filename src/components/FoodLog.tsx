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
        <h2 className="text-xs font-semibold text-mist tracking-widest uppercase mb-3">
          Today&apos;s Log
        </h2>
        <div className="text-center py-14 border-2 border-dashed border-stone-200 rounded-2xl">
          <p className="text-3xl mb-2">🍽️</p>
          <p className="text-sm font-medium text-ink mb-0.5">Nothing logged yet</p>
          <p className="text-xs text-mist">Add your first meal using the panel above</p>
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
      <h2 className="text-xs font-semibold text-mist tracking-widest uppercase mb-4">
        Today&apos;s Log
        <span className="ml-2 font-mono font-normal normal-case tracking-normal text-forest">
          {totalCount} item{totalCount !== 1 ? "s" : ""}
        </span>
      </h2>

      <div className="flex flex-col gap-5">
        {groups.map(({ meal, items }) => {
          const groupCals = items.reduce((sum, e) => sum + e.calories * e.quantity, 0);
          return (
            <div key={meal}>
              {/* Meal group header */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-base">{MEAL_ICONS[meal as MealType]}</span>
                  <span className="text-sm font-semibold text-ink">{meal}</span>
                  <span className="text-xs text-mist">
                    · {items.length} item{items.length !== 1 ? "s" : ""}
                  </span>
                </div>
                <span className="font-mono text-sm font-medium text-mist tabular-nums">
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
