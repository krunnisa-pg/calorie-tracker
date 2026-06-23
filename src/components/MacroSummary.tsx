"use client";
import { useState } from "react";
import type { LogEntry } from "@/lib/types";

interface Props {
  entries: LogEntry[];
  goal: number;
  onGoalChange: (g: number) => void;
}

export default function MacroSummary({ entries, goal, onGoalChange }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");

  const totals = entries.reduce(
    (acc, e) => ({
      calories: acc.calories + e.calories * e.quantity,
      protein: acc.protein + e.protein * e.quantity,
      carbs: acc.carbs + e.carbs * e.quantity,
      fat: acc.fat + e.fat * e.quantity,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  const calPct = Math.min((totals.calories / goal) * 100, 100);
  const remaining = Math.max(goal - totals.calories, 0);

  const progressColor =
    calPct < 75 ? "bg-forest" : calPct < 95 ? "bg-honey" : "bg-rose-500";
  const progressTextColor =
    calPct < 75 ? "text-forest" : calPct < 95 ? "text-honey" : "text-rose-500";

  const calForMacro = {
    protein: totals.protein * 4,
    carbs: totals.carbs * 4,
    fat: totals.fat * 9,
  };
  const macroTotal = calForMacro.protein + calForMacro.carbs + calForMacro.fat || 1;

  const macros = [
    { label: "Protein", value: totals.protein, pct: (calForMacro.protein / macroTotal) * 100, barColor: "bg-sky-400", textColor: "text-sky-600" },
    { label: "Carbs",   value: totals.carbs,   pct: (calForMacro.carbs   / macroTotal) * 100, barColor: "bg-honey",   textColor: "text-honey" },
    { label: "Fat",     value: totals.fat,      pct: (calForMacro.fat    / macroTotal) * 100, barColor: "bg-rose-400", textColor: "text-rose-500" },
  ];

  const commitGoal = () => {
    const n = parseInt(draft, 10);
    if (n > 0) onGoalChange(n);
    setEditing(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 mb-5">
      {/* Calorie count + goal */}
      <div className="flex items-end justify-between mb-4">
        <div>
          <p className="text-xs font-semibold text-mist tracking-widest uppercase mb-1">Calories today</p>
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-5xl font-medium text-ink tabular-nums leading-none">
              {Math.round(totals.calories).toLocaleString()}
            </span>
            <span className="text-mist text-sm">kcal</span>
          </div>
        </div>

        <div className="text-right">
          <p className="text-xs text-mist mb-1">Goal</p>
          {editing ? (
            <input
              autoFocus
              type="number"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onBlur={commitGoal}
              onKeyDown={(e) => e.key === "Enter" && commitGoal()}
              className="w-24 text-right border border-forest rounded-lg px-2 py-1 font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-forest"
            />
          ) : (
            <button
              onClick={() => { setDraft(String(goal)); setEditing(true); }}
              className="font-mono text-sm font-medium text-mist hover:text-ink transition-colors border-b border-dashed border-stone-200 hover:border-ink"
              title="Click to change goal"
            >
              {goal.toLocaleString()} kcal
            </button>
          )}
          {totals.calories < goal && (
            <p className={`text-xs mt-0.5 ${progressTextColor}`}>
              {Math.round(remaining).toLocaleString()} left
            </p>
          )}
          {totals.calories >= goal && (
            <p className="text-xs mt-0.5 text-rose-500 font-medium">Goal reached!</p>
          )}
        </div>
      </div>

      {/* Calorie progress bar */}
      <div className="mb-4">
        <div className="w-full h-3 bg-stone-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${progressColor}`}
            style={{ width: `${calPct}%` }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-xs text-mist">0</span>
          <span className={`text-xs font-medium tabular-nums font-mono ${progressTextColor}`}>
            {Math.round(calPct)}%
          </span>
          <span className="text-xs text-mist font-mono tabular-nums">{goal.toLocaleString()}</span>
        </div>
      </div>

      {/* Macro proportion bar */}
      <div className="flex rounded-full overflow-hidden h-2 bg-stone-100 mb-3">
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

      {/* Macro values */}
      <div className="grid grid-cols-3 gap-2">
        {macros.map((m) => (
          <div key={m.label} className="text-center bg-stone-50 rounded-xl py-2">
            <p className={`font-mono text-base font-semibold tabular-nums ${m.textColor}`}>
              {Math.round(m.value)}g
            </p>
            <p className="text-xs text-mist mt-0.5">{m.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
