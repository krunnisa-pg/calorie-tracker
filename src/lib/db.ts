import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const DB_DIR = path.join(process.cwd(), ".data");
const DB_PATH = path.join(DB_DIR, "calorie-tracker.db");

let db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (db) return db;
  if (!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR, { recursive: true });
  db = new Database(DB_PATH);
  db.exec(`
    CREATE TABLE IF NOT EXISTS log_entries (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      foodId      TEXT    NOT NULL,
      foodName    TEXT    NOT NULL,
      calories    REAL    NOT NULL,
      protein     REAL    NOT NULL,
      carbs       REAL    NOT NULL,
      fat         REAL    NOT NULL,
      servingSize TEXT    NOT NULL,
      quantity    REAL    NOT NULL DEFAULT 1,
      meal        TEXT    NOT NULL DEFAULT 'Snack',
      date        TEXT    NOT NULL,
      createdAt   TEXT    NOT NULL
    )
  `);
  // Migrate existing DBs that don't have the meal column yet
  const cols = db.prepare("PRAGMA table_info(log_entries)").all() as { name: string }[];
  if (!cols.some((c) => c.name === "meal")) {
    db.exec("ALTER TABLE log_entries ADD COLUMN meal TEXT NOT NULL DEFAULT 'Snack'");
  }
  return db;
}
