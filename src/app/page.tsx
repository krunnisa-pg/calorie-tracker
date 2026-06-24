"use client";
import { useState, useEffect, useCallback } from "react";
import MacroSummary from "@/components/MacroSummary";
import FoodSearch from "@/components/FoodSearch";
import AITextSearch from "@/components/AITextSearch";
import AIImageUpload from "@/components/AIImageUpload";
import FoodLog from "@/components/FoodLog";
import type { Food, LogEntry, AIFoodItem, MealType } from "@/lib/types";
import { MEAL_TYPES, MEAL_ICONS } from "@/lib/types";

type Tab = "quick" | "text" | "photo";

const today = () => new Date().toISOString().slice(0, 10);

function aiItemToLogPayload(item: AIFoodItem, meal: MealType, date: string) {
  return {
    foodId: `ai-${item.name.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}`,
    foodName: item.name,
    calories: item.calories,
    protein: item.protein,
    carbs: item.carbs,
    fat: item.fat,
    servingSize: item.servingSize,
    quantity: 1,
    meal,
    date,
  };
}

const TABS: { key: Tab; label: string }[] = [
  { key: "quick", label: "Quick Add" },
  { key: "text",  label: "Describe" },
  { key: "photo", label: "Photo" },
];

function guessMeal(): MealType {
  const h = new Date().getHours();
  if (h < 10) return "Breakfast";
  if (h < 14) return "Lunch";
  if (h < 20) return "Dinner";
  return "Snack";
}

export default function Home() {
  const [entries, setEntries] = useState<LogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>("quick");
  const [meal, setMeal] = useState<MealType>(guessMeal);
  const [goal, setGoal] = useState(2000);

  useEffect(() => {
    const saved = localStorage.getItem("calorieGoal");
    if (saved) setGoal(Number(saved));
  }, []);

  const handleGoalChange = (g: number) => {
    setGoal(g);
    localStorage.setItem("calorieGoal", String(g));
  };

  const fetchEntries = useCallback(async () => {
    const res = await fetch(`/api/log?date=${today()}`);
    const data = await res.json();
    setEntries(data.entries);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchEntries();
  }, [fetchEntries]);

  const handleAddFood = async (food: Food) => {
    await fetch("/api/log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...food,
        foodId: food.id,
        foodName: food.name,
        quantity: 1,
        meal,
        date: today(),
      }),
    });
    fetchEntries();
  };

  const handleAddAIItem = async (item: AIFoodItem) => {
    await fetch("/api/log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(aiItemToLogPayload(item, meal, today())),
    });
    fetchEntries();
  };

  const handleDelete = async (id: number) => {
    await fetch(`/api/log/${id}`, { method: "DELETE" });
    fetchEntries();
  };

  return (
    <main className="max-w-2xl mx-auto px-4 py-6 pb-16">
      {/* Header */}
      <header className="flex items-end justify-between mb-7">
        <div>
          <h1 className="text-2xl font-bold text-ink tracking-tight leading-none">
            Calorie Tracker
          </h1>
          <p className="text-sm text-mist mt-1 leading-none">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
        <div className="w-8 h-8 rounded-full bg-forest flex items-center justify-center flex-shrink-0 mb-0.5">
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.5C12 6.5 8 9 8 13a4 4 0 008 0c0-4-4-6.5-4-6.5z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.5V20" />
          </svg>
        </div>
      </header>

      {loading ? (
        <div className="flex items-center justify-center py-24 gap-2 text-mist">
          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
          </svg>
          <span className="text-sm">Loading your log&hellip;</span>
        </div>
      ) : (
        <>
          <MacroSummary entries={entries} goal={goal} onGoalChange={handleGoalChange} />

          {/* Add food panel */}
          <div className="bg-white rounded-2xl border border-stone-100 shadow-sm mb-5 overflow-hidden">
            {/* Meal selector */}
            <div className="px-4 pt-4 pb-3 border-b border-stone-100">
              <p className="text-xs text-mist mb-2.5">
                Logging to
              </p>
              <div className="flex gap-2 flex-wrap">
                {MEAL_TYPES.map((m) => (
                  <button
                    key={m}
                    onClick={() => setMeal(m)}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      meal === m
                        ? "bg-forest text-white"
                        : "bg-stone-100 text-mist hover:bg-stone-200 hover:text-ink"
                    }`}
                  >
                    <span className="text-sm leading-none">{MEAL_ICONS[m]}</span>
                    <span>{m}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Tab bar */}
            <div className="flex border-b border-stone-100">
              {TABS.map((t) => (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key)}
                  className={`flex-1 py-3 text-sm font-medium transition-colors relative ${
                    tab === t.key
                      ? "text-ink"
                      : "text-mist hover:text-ink"
                  }`}
                >
                  {tab === t.key && (
                    <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-forest rounded-t-full" />
                  )}
                  {t.label}
                </button>
              ))}
            </div>

            <div className="p-4">
              {tab === "quick" && <FoodSearch onAdd={handleAddFood} />}
              {tab === "text"  && <AITextSearch onAdd={handleAddAIItem} />}
              {tab === "photo" && <AIImageUpload onAdd={handleAddAIItem} />}
            </div>
          </div>

          <FoodLog entries={entries} onDelete={handleDelete} />
        </>
      )}
    </main>
  );
}
