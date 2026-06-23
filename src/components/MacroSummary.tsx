import type { LogEntry } from "@/lib/types";

interface Props {
  entries: LogEntry[];
}

export default function MacroSummary({ entries }: Props) {
  const totals = entries.reduce(
    (acc, e) => ({
      calories: acc.calories + e.calories * e.quantity,
      protein: acc.protein + e.protein * e.quantity,
      carbs: acc.carbs + e.carbs * e.quantity,
      fat: acc.fat + e.fat * e.quantity,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  const macros = [
    { label: "Protein", value: totals.protein, unit: "g", color: "text-blue-600" },
    { label: "Carbs",   value: totals.carbs,   unit: "g", color: "text-yellow-600" },
    { label: "Fat",     value: totals.fat,     unit: "g", color: "text-red-500" },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
      <div className="text-center mb-4">
        <p className="text-5xl font-bold text-gray-900">{Math.round(totals.calories)}</p>
        <p className="text-gray-500 text-sm mt-1">kcal today</p>
      </div>
      <div className="flex justify-around">
        {macros.map((m) => (
          <div key={m.label} className="text-center">
            <p className={`text-2xl font-semibold ${m.color}`}>
              {Math.round(m.value)}{m.unit}
            </p>
            <p className="text-xs text-gray-400 mt-0.5">{m.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
