import type { LogEntry } from "@/lib/types";
import FoodCard from "./FoodCard";

interface Props {
  entries: LogEntry[];
  onDelete: (id: number) => void;
}

export default function FoodLog({ entries, onDelete }: Props) {
  return (
    <section>
      <h2 className="text-xs font-semibold text-mist tracking-widest uppercase mb-3">
        Today&apos;s Log
        {entries.length > 0 && (
          <span className="ml-2 font-mono font-normal normal-case tracking-normal text-forest">
            {entries.length} item{entries.length !== 1 ? "s" : ""}
          </span>
        )}
      </h2>

      {entries.length === 0 ? (
        <div className="text-center py-14 border-2 border-dashed border-stone-200 rounded-2xl">
          <p className="text-3xl mb-2">🍽️</p>
          <p className="text-sm font-medium text-ink mb-0.5">Nothing logged yet</p>
          <p className="text-xs text-mist">Add your first meal using the panel above</p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {entries.map((e) => (
            <FoodCard key={e.id} entry={e} onDelete={onDelete} />
          ))}
        </div>
      )}
    </section>
  );
}
