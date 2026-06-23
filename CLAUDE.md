# Calorie Tracker

A single-page web app for tracking daily food intake with macros. No login, no accounts — just open and track. Looks and feels like a real product.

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
| Styling | Tailwind CSS (custom design tokens) |
| Fonts | DM Sans (body) + DM Mono (numbers) via `next/font/google` |
| Database | SQLite via `better-sqlite3` |
| AI | Gemini `gemini-2.5-flash-lite` via `@google/generative-ai` |
| Runtime | Node.js ≥ 18 |

## Folder Structure

```
src/
  app/
    page.tsx              # Main page: entries, tab state, meal selector, goal
    layout.tsx            # Root layout + DM Sans/DM Mono font loading
    globals.css           # Tailwind base + antialiasing
    api/
      log/route.ts        # GET (by date) + POST (add entry with meal field)
      log/[id]/route.ts   # DELETE (remove entry)
      ai/text/route.ts    # POST: text description → Gemini → AIFoodResult
      ai/image/route.ts   # POST: multipart image → Gemini → AIFoodResult
  components/
    MacroSummary.tsx      # Calorie goal progress bar + macro proportion bar
    FoodSearch.tsx        # Searchable 24-food grid with add-flash feedback
    FoodLog.tsx           # Log grouped by meal (Breakfast/Lunch/Dinner/Snack)
    FoodCard.tsx          # Single entry row with always-visible mobile delete
    AITextSearch.tsx      # Describe meal → Gemini → per-item add with confirmation
    AIImageUpload.tsx     # Photo upload → preview → Gemini → add all or individually
  lib/
    db.ts                 # SQLite init + meal column migration
    foods.ts              # 24 preset foods with full macros
    gemini.ts             # analyzeText() + analyzeImage() helpers
    types.ts              # Food, LogEntry, MealType, AIFoodItem, AIFoodResult
.data/
  calorie-tracker.db      # SQLite database (gitignored)
docs/
  2026-06-23-initial-build.md
  2026-06-23-ai-nutrition-routes.md
  2026-06-23-ai-frontend.md
  2026-06-23-ralph-loop-polish.md
PLAN.md                   # Build summary and roadmap
```

## Design Tokens

Warm-stone ground palette with forest green accent:

| Token | Hex | Usage |
|---|---|---|
| `ground` | `#F5F3EE` | Page background |
| `ink` | `#1A1916` | Primary text |
| `forest` | `#2A5F3C` | Accent, CTAs, active states |
| `forest-50` | `#E8F2EC` | Hover fills, tile backgrounds |
| `honey` | `#C17C2B` | Carbs macro, warning states |
| `mist` | `#928E86` | Secondary text, labels |

## Data Model

```typescript
type MealType = "Breakfast" | "Lunch" | "Dinner" | "Snack";

interface LogEntry {
  id: number; foodId: string; foodName: string;
  calories: number; protein: number; carbs: number; fat: number;
  servingSize: string; quantity: number; meal: MealType;
  date: string; createdAt: string;
}
```

## API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/log?date=YYYY-MM-DD` | Fetch entries for a date |
| POST | `/api/log` | Add entry (requires `meal` field) |
| DELETE | `/api/log/:id` | Remove entry |
| POST | `/api/ai/text` | Text → Gemini → `AIFoodResult` |
| POST | `/api/ai/image` | `multipart/form-data` image → Gemini → `AIFoodResult` |

## Features

- **Daily calorie goal** — click-to-edit, persisted in `localStorage`, progress bar turns amber at 75% and red at 95%
- **Macro proportion bar** — P/C/F displayed as proportional color segments (sky/honey/rose)
- **Meal categories** — auto-guesses by time of day; entries grouped by Breakfast → Lunch → Dinner → Snack in the log
- **Three add modes** — Quick Add (24 preset foods), Describe Meal (AI text), Photo (AI image)
- **Add confirmation** — food cards flash "Added!" on click; AI result items show "✓ Added" state for 1.8s
- **Mobile delete** — delete button always visible on small screens; hover-only on desktop

## Next Steps

- Deploy to Vercel (zero-config with Next.js)
- Date picker to browse past days
- Food history charts (weekly calorie + macro trends)
- User preferences (custom calorie goal per day, preferred units)
- Barcode scanning via camera to look up packaged foods
- Custom quantity / serving size input per log entry
- CSV export for nutrition data
