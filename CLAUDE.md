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
    globals.css           # Tailwind base, focus ring, selection color, reduced-motion
    api/
      log/route.ts        # GET (by date) + POST (add entry with meal field)
      log/[id]/route.ts   # DELETE (remove entry)
      ai/text/route.ts    # POST: text description → Gemini → AIFoodResult
      ai/image/route.ts   # POST: multipart image → Gemini → AIFoodResult
  components/
    MacroSummary.tsx      # Gradient calorie bar + macro proportion bar + tiles
    FoodSearch.tsx        # Searchable 24-food grid with add-flash feedback
    FoodLog.tsx           # Log grouped by meal (Breakfast/Lunch/Dinner/Snack)
    FoodCard.tsx          # Entry row with color-coded macro pills, mobile delete
    AITextSearch.tsx      # Describe meal → Gemini → per-item add with confirmation
    AIImageUpload.tsx     # Photo upload → preview → Gemini → add individually
  lib/
    db.ts                 # SQLite init + meal column migration
    foods.ts              # 24 preset foods with full macros
    gemini.ts             # analyzeText() + analyzeImage() helpers
    types.ts              # Food, LogEntry, MealType, AIFoodItem, AIFoodResult
.data/
  calorie-tracker.db      # SQLite database (gitignored)
docs/                     # Session-by-session build logs
PLAN.md                   # What We Built / What We Improved / Future Roadmap
```

## Design Tokens

Warm-stone ground palette with forest green accent:

| Token | Hex | Usage |
|---|---|---|
| `ground` | `#F5F3EE` | Page background |
| `ink` | `#1A1916` | Primary text |
| `forest` | `#2A5F3C` | Accent, CTAs, active states |
| `forest-50` | `#E8F2EC` | Hover fills |
| `honey` | `#C17C2B` | Carbs macro |
| `steel` | `#4A7FB5` | Protein macro |
| `mist` | `#928E86` | Secondary text, labels |

The calorie progress bar uses a continuous gradient (`forest → honey → rose`) rather than switching colors — it reveals more warm color as you eat, making progress feel continuous rather than binary.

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

- **Daily calorie goal** — click-to-edit, persisted in `localStorage`, gradient progress bar
- **Macro proportion bar** — P/C/F as proportional color segments (steel/honey/rose)
- **Macro tiles** — per-macro gram totals with color-matched tile backgrounds
- **Meal categories** — auto-guessed by time of day; log grouped by Breakfast → Lunch → Dinner → Snack
- **Three add modes** — Quick Add (24 preset foods), Describe (AI text), Photo (AI image)
- **Add confirmation** — food cards flash "Added" on click; AI items show "✓ Added" for 1.8s
- **Mobile delete** — always visible on small screens; hover-only on desktop
- **Accessible** — `focus-visible` ring in forest green, `prefers-reduced-motion` support

## Next Steps

- Deploy to Vercel (zero-config with Next.js; add `GEMINI_API_KEY` in dashboard)
- Date picker to browse past days
- Food history charts (weekly calorie + macro trends)
- User preferences (custom macro targets, preferred units)
- Barcode scanning via camera to look up packaged foods
- Custom quantity / serving size input per log entry
- CSV export for nutrition data
