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

  const tabs: { key: Tab; label: string }[] = [
    { key: "quick", label: "Quick Add" },
    { key: "text",  label: "Describe Meal" },
    { key: "photo", label: "Photo" },
  ];

  return (
    <main className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Calorie Tracker</h1>

      {loading ? (
        <p className="text-center text-gray-400 py-20">Loading&hellip;</p>
      ) : (
        <>
          <MacroSummary entries={entries} />

          <div className="bg-white rounded-2xl shadow-sm p-4 mb-6">
            <div className="flex gap-1 mb-4 bg-gray-100 rounded-xl p-1">
              {tabs.map((t) => (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key)}
                  className={`flex-1 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                    tab === t.key
                      ? "bg-white text-gray-900 shadow-sm"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {tab === "quick" && <FoodSearch onAdd={handleAddFood} />}
            {tab === "text"  && <AITextSearch onAdd={handleAddAIItem} />}
            {tab === "photo" && <AIImageUpload onAdd={handleAddAIItem} />}
          </div>

          <FoodLog entries={entries} onDelete={handleDelete} />
        </>
      )}
    </main>
  );
}
