"use client";
import { useState, useEffect, useCallback } from "react";
import MacroSummary from "@/components/MacroSummary";
import FoodSearch from "@/components/FoodSearch";
import AITextSearch from "@/components/AITextSearch";
import AIImageUpload from "@/components/AIImageUpload";
import FoodLog from "@/components/FoodLog";
import type { Food, LogEntry, AIFoodItem } from "@/lib/types";

type Tab = "quick" | "text" | "photo";

const today = () => new Date().toISOString().slice(0, 10);

function aiItemToLogPayload(item: AIFoodItem, date: string) {
  return {
    foodId: `ai-${item.name.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}`,
    foodName: item.name,
    calories: item.calories,
    protein: item.protein,
    carbs: item.carbs,
    fat: item.fat,
    servingSize: item.servingSize,
    quantity: 1,
    date,
  };
}

const TABS: { key: Tab; label: string; icon: string }[] = [
  { key: "quick", label: "Quick Add", icon: "⚡" },
  { key: "text",  label: "Describe",  icon: "✍️" },
  { key: "photo", label: "Photo",     icon: "📷" },
];

export default function Home() {
  const [entries, setEntries] = useState<LogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>("quick");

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
        date: today(),
      }),
    });
    fetchEntries();
  };

  const handleAddAIItem = async (item: AIFoodItem) => {
    await fetch("/api/log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(aiItemToLogPayload(item, today())),
    });
    fetchEntries();
  };

  const handleDelete = async (id: number) => {
    await fetch(`/api/log/${id}`, { method: "DELETE" });
    fetchEntries();
  };

  return (
    <main className="max-w-2xl mx-auto px-4 py-8">
      {/* Header */}
      <header className="mb-6">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-xl">🌿</span>
          <h1 className="text-xl font-semibold text-ink tracking-tight">Calorie Tracker</h1>
        </div>
        <p className="text-mist text-sm ml-7">
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
        </p>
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
          <MacroSummary entries={entries} />

          {/* Add food panel */}
          <div className="bg-white rounded-2xl border border-stone-100 shadow-sm mb-5 overflow-hidden">
            {/* Tab bar */}
            <div className="flex border-b border-stone-100">
              {TABS.map((t) => (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key)}
                  className={`flex-1 py-3 text-sm font-medium transition-colors flex items-center justify-center gap-1.5 ${
                    tab === t.key
                      ? "text-forest border-b-2 border-forest bg-forest-50"
                      : "text-mist hover:text-ink hover:bg-stone-50"
                  }`}
                >
                  <span className="text-base leading-none">{t.icon}</span>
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
