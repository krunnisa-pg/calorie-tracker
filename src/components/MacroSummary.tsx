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

  const cal = {
    protein: totals.protein * 4,
    carbs: totals.carbs * 4,
    fat: totals.fat * 9,
  };
  const macroTotal = cal.protein + cal.carbs + cal.fat || 1;
  const pct = {
    protein: (cal.protein / macroTotal) * 100,
    carbs: (cal.carbs / macroTotal) * 100,
    fat: (cal.fat / macroTotal) * 100,
  };

  const macros = [
    { label: "Protein", value: totals.protein, pct: pct.protein, barColor: "bg-sky-400" },
    { label: "Carbs",   value: totals.carbs,   pct: pct.carbs,   barColor: "bg-honey" },
    { label: "Fat",     value: totals.fat,      pct: pct.fat,     barColor: "bg-rose-400" },
  ];

  return (
    <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6 mb-5">
      <div className="flex items-end justify-between mb-5">
        <div>
          <p className="text-sm text-mist font-medium tracking-wide uppercase mb-1">Today</p>
          <p className="font-mono text-6xl font-medium text-ink tabular-nums leading-none">
            {Math.round(totals.calories).toLocaleString()}
          </p>
          <p className="text-mist text-sm mt-1">kcal</p>
        </div>
        <div className="text-right space-y-1">
          {macros.map((m) => (
            <div key={m.label} className="flex items-center gap-2 justify-end">
              <span className="text-xs text-mist">{m.label}</span>
              <span className="font-mono text-sm font-medium text-ink tabular-nums w-12 text-right">
                {Math.round(m.value)}g
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Macro proportion bar */}
      <div className="flex rounded-full overflow-hidden h-2 bg-stone-100">
        {totals.calories === 0 ? (
          <div className="w-full h-full bg-stone-100" />
        ) : (
          macros.map((m) => (
            <div
              key={m.label}
              className={`${m.barColor} h-full transition-all duration-500`}
              style={{ width: `${m.pct}%` }}
              title={`${m.label}: ${Math.round(m.pct)}%`}
            />
          ))
        )}
      </div>

      {totals.calories > 0 && (
        <div className="flex justify-between mt-1.5">
          {macros.map((m) => (
            <div key={m.label} className="flex items-center gap-1">
              <span className={`w-2 h-2 rounded-full ${m.barColor} inline-block`} />
              <span className="text-xs text-mist">{Math.round(m.pct)}%</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
