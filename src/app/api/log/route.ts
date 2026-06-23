import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import type { LogEntry } from "@/lib/types";

export async function GET(req: NextRequest) {
  const date = req.nextUrl.searchParams.get("date") ?? new Date().toISOString().slice(0, 10);
  const db = getDb();
  const entries = db.prepare("SELECT * FROM log_entries WHERE date = ? ORDER BY createdAt ASC").all(date) as LogEntry[];
  return NextResponse.json({ entries });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { foodId, foodName, calories, protein, carbs, fat, servingSize, quantity, meal, date } = body;
  const createdAt = new Date().toISOString();
  const db = getDb();
  const result = db
    .prepare(
      `INSERT INTO log_entries (foodId, foodName, calories, protein, carbs, fat, servingSize, quantity, meal, date, createdAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(foodId, foodName, calories, protein, carbs, fat, servingSize, quantity, meal ?? "Snack", date, createdAt);
  const entry = db.prepare("SELECT * FROM log_entries WHERE id = ?").get(result.lastInsertRowid) as LogEntry;
  return NextResponse.json({ entry }, { status: 201 });
}
