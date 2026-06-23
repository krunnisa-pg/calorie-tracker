# Calorie Tracker

A single-page web app for tracking daily food intake with macros. No login, no accounts — just open and track.

## Running the App

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint       # ESLint check
```

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | SQLite via better-sqlite3 |
| AI | Gemini `gemini-2.5-flash-lite` via `@google/generative-ai` |
| Runtime | Node.js ≥ 18 |

## Folder Structure

```
src/
  app/
    page.tsx              # Main page (client component)
    layout.tsx            # Root layout
    api/
      log/route.ts        # GET (fetch entries) + POST (add entry)
      log/[id]/route.ts   # DELETE (remove entry)
  components/
    MacroSummary.tsx      # Daily calorie + macro totals bar
    FoodSearch.tsx        # Searchable preset food grid
    FoodLog.tsx           # Today's log list
    FoodCard.tsx          # Single log entry row
  lib/
    db.ts                 # SQLite connection + schema init
    foods.ts              # 24 preset foods with full macros
    gemini.ts             # Gemini SDK client (analyzeText, analyzeImage)
    types.ts              # Food, LogEntry, AIFoodItem, AIFoodResult interfaces
.data/
  calorie-tracker.db      # SQLite database (gitignored)
docs/
  2026-06-23-initial-build.md
```

## Data Model

```typescript
interface Food {
  id: string; name: string;
  calories: number; protein: number; carbs: number; fat: number;
  servingSize: string;
}

interface LogEntry {
  id: number; foodId: string; foodName: string;
  calories: number; protein: number; carbs: number; fat: number;
  servingSize: string; quantity: number; date: string; createdAt: string;
}
```

## API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/log?date=YYYY-MM-DD` | Fetch entries for a date |
| POST | `/api/log` | Add a log entry |
| DELETE | `/api/log/:id` | Remove a log entry |
| POST | `/api/ai/text` | AI nutrition lookup from text description |
| POST | `/api/ai/image` | AI nutrition lookup from meal photo (`multipart/form-data`, field `image`) |

Both AI routes return `AIFoodResult`:

```typescript
interface AIFoodResult {
  description: string;
  totalCalories: number; totalProtein: number; totalCarbs: number; totalFat: number;
  items: Array<{ name: string; calories: number; protein: number; carbs: number; fat: number; servingSize: string }>;
}
```

Requires `GEMINI_API_KEY` in `.env`.

## Add Food Modes

Three ways to add food to the log:

1. **Quick Add** — searchable grid of 24 preset foods
2. **Describe Meal** — plain-English description → Gemini returns items to add individually
3. **Photo** — upload a meal photo → Gemini identifies foods → preview + confirm before adding

## What's Next

- Custom quantity / serving size input per entry
- Date picker to view past days
- Daily calorie goal with progress bar
- Weekly summary chart
- CSV export
