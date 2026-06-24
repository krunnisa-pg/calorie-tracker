"use client";
import { useState } from "react";
import type { LogEntry } from "@/lib/types";

interface Props {
  entries: LogEntry[];
  goal: number;
  onGoalChange: (g: number) => void;
}

function EditIcon() {
  return (
    <svg className="w-3 h-3 inline-block ml-1 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M9 13l6.586-6.586a2 2 0 112.828 2.828L11.828 15.828A2 2 0 019 16.414V13z" />
    </svg>
  );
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
  const remaining = Math.max(goal - Math.round(totals.calories), 0);
  const over = Math.round(totals.calories) > goal;

  const statusColor =
    calPct < 75 ? "text-forest" : calPct < 95 ? "text-honey" : "text-rose-500";

  const calForMacro = {
    protein: totals.protein * 4,
    carbs: totals.carbs * 4,
    fat: totals.fat * 9,
  };
  const macroTotal = calForMacro.protein + calForMacro.carbs + calForMacro.fat || 1;

  const macros = [
    {
      label: "Protein",
      value: totals.protein,
      pct: (calForMacro.protein / macroTotal) * 100,
      barColor: "bg-steel",
      tileBg: "bg-steel-50",
      tileText: "text-steel",
    },
    {
      label: "Carbs",
      value: totals.carbs,
      pct: (calForMacro.carbs / macroTotal) * 100,
      barColor: "bg-honey",
      tileBg: "bg-honey-50",
      tileText: "text-honey",
    },
    {
      label: "Fat",
      value: totals.fat,
      pct: (calForMacro.fat / macroTotal) * 100,
      barColor: "bg-rose-400",
      tileBg: "bg-rose-50",
      tileText: "text-rose-500",
    },
  ];

  const commitGoal = () => {
    const n = parseInt(draft, 10);
    if (n > 0) onGoalChange(n);
    setEditing(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 mb-5">
      {/* Calorie hero + goal */}
      <div className="flex items-end justify-between mb-4">
        <div>
          <p className="text-xs text-mist mb-1.5 uppercase tracking-wider">
            Today
          </p>
          <div className="flex items-baseline gap-1.5">
            <span className="font-mono text-5xl font-semibold text-ink tabular-nums leading-none">
              {Math.round(totals.calories).toLocaleString()}
            </span>
            <span className="text-mist text-sm leading-none mb-1">kcal</span>
          </div>
        </div>

        <div className="text-right mb-0.5">
          <p className="text-xs text-mist mb-1">Daily goal</p>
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
              className="font-mono text-sm font-medium text-mist hover:text-ink transition-colors group"
              title="Click to change your daily goal"
            >
              {goal.toLocaleString()} kcal
              <EditIcon />
            </button>
          )}
          {over ? (
            <p className="text-xs mt-1 text-rose-500 font-semibold font-mono tabular-nums">
              +{(Math.round(totals.calories) - goal).toLocaleString()} over
            </p>
          ) : (
            <p className={`text-xs mt-1 font-semibold font-mono tabular-nums ${statusColor}`}>
              {remaining.toLocaleString()} left
            </p>
          )}
        </div>
      </div>

      {/* Calorie progress bar — gradient reveals from left as calories accumulate */}
      <div className="w-full h-3 bg-stone-100 rounded-full overflow-hidden mb-5">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${calPct}%`,
            background: "linear-gradient(to right, #2A5F3C 0%, #C17C2B 68%, #F43F5E 92%)",
          }}
        />
      </div>

      {/* Macro section */}
      <div className="flex items-center justify-between mb-2.5">
        <p className="text-xs font-semibold text-mist uppercase tracking-wider">Macros</p>
        {totals.calories > 0 && (
          <p className="text-xs text-mist font-mono tabular-nums">
            {macros.map((m) => `${Math.round(m.pct)}%`).join(" · ")}
          </p>
        )}
      </div>
      <div className="flex rounded-full overflow-hidden h-1.5 bg-stone-100 mb-3">
        {totals.calories === 0 ? (
          <div className="w-full h-full bg-stone-100" />
        ) : (
          macros.map((m) => (
            <div
              key={m.label}
              className={`${m.barColor} h-full transition-all duration-700 ease-out`}
              style={{ width: `${m.pct}%` }}
              title={`${m.label}: ${Math.round(m.pct)}%`}
            />
          ))
        )}
      </div>

      {/* Macro value tiles */}
      <div className="grid grid-cols-3 gap-2">
        {macros.map((m) => (
          <div key={m.label} className={`text-center ${m.tileBg} rounded-xl py-3`}>
            <p className={`font-mono text-lg font-semibold tabular-nums leading-none ${m.tileText}`}>
              {Math.round(m.value)}
              <span className="text-xs font-normal ml-0.5">g</span>
            </p>
            <p className="text-xs text-mist mt-1">{m.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
