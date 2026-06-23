"use client";
import { useState, useEffect, useCallback } from "react";
import MacroSummary from "@/components/MacroSummary";
import FoodSearch from "@/components/FoodSearch";
import FoodLog from "@/components/FoodLog";
import type { Food, LogEntry } from "@/lib/types";

const today = () => new Date().toISOString().slice(0, 10);

export default function Home() {
  const [entries, setEntries] = useState<LogEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchEntries = useCallback(async () => {
    const res = await fetch(`/api/log?date=${today()}`);
    const data = await res.json();
    setEntries(data.entries);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchEntries();
  }, [fetchEntries]);

  const handleAdd = async (food: Food) => {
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

  const handleDelete = async (id: number) => {
    await fetch(`/api/log/${id}`, { method: "DELETE" });
    fetchEntries();
  };

  return (
    <main className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Calorie Tracker</h1>
      {loading ? (
        <p className="text-center text-gray-400 py-20">Loading&hellip;</p>
      ) : (
        <>
          <MacroSummary entries={entries} />
          <FoodSearch onAdd={handleAdd} />
          <FoodLog entries={entries} onDelete={handleDelete} />
        </>
      )}
    </main>
  );
}
