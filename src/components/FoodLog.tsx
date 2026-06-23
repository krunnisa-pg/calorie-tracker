import type { LogEntry } from "@/lib/types";
import FoodCard from "./FoodCard";

interface Props {
  entries: LogEntry[];
  onDelete: (id: number) => void;
}

export default function FoodLog({ entries, onDelete }: Props) {
  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-700 mb-3">Today&apos;s Log</h2>
      {entries.length === 0 ? (
        <p className="text-center text-gray-400 py-10">
          No foods logged yet. Add something above!
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          {entries.map((e) => (
            <FoodCard key={e.id} entry={e} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
