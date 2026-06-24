# Calorie Tracker — Build Summary

## What We Built

A complete single-page calorie tracking web app. No accounts, no login — open it and start logging. Built in one session, production-quality design.

**Stack**: Next.js 14 · TypeScript · Tailwind CSS · SQLite · Gemini AI

**Core screens** (all on one page):
- **Macro summary** — big calorie number against your daily goal, gradient progress bar, macro proportion visualization (P/C/F as color segments)
- **Add food panel** — tabbed with three modes: Quick Add, Describe Meal, Photo
- **Today's log** — entries grouped by meal: Breakfast, Lunch, Dinner, Snack

**The three ways to add food:**
1. **Quick Add** — searchable grid of 24 common foods with instant add and flash confirmation
2. **Describe Meal** — type anything natural ("grilled chicken with rice and salad"), Gemini estimates each component with calories + macros, you add items individually
3. **Photo** — upload a meal photo, Gemini identifies the foods, shows a preview list, you confirm before adding

**Data**: SQLite database in `.data/calorie-tracker.db` (gitignored). Schema: one `log_entries` table with food name, macros, meal type, date, and creation time.

---

## What We Improved

### Round 1 — Core features (previous session)
- Daily calorie goal with color-coded progress bar stored in `localStorage`
- Meal categories: Breakfast, Lunch, Dinner, Snack — auto-guessed by time of day
- Food log grouped by meal with per-group calorie totals
- Goal click-to-edit inline with pencil affordance

### Round 2 — Initial design review (previous session)
- Color tokens as nested Tailwind objects (resolved JIT ambiguity)
- Mobile delete always visible on touch, hover-only on desktop
- Tab bar underline-only active indicator
- Meal pill bar `flex-wrap` for narrow viewports
- Add confirmation flash states on Quick Add and AI results

### Round 3 — Ralph Loop + frontend-design skill (2026-06-24)
- **Custom `steel` color token** replacing off-palette `sky-*` for protein
- **Gradient calorie bar** — `#2A5F3C → #C17C2B → #F43F5E` revealing continuously as you eat (the signature design element)
- **Color-coded macro pills** in FoodCard, AI results: `Xg P · Xg C · Xg F` replacing cryptic `PX CX FX`
- **Header redesign** — `text-2xl font-bold` wordmark, clean SVG icon, removed emoji-in-box pattern
- **Empty state** — clean white card with icon, directional copy, no dashed border
- **Image upload zone** — solid surface with SVG camera icon, no dashed border
- **AI result backgrounds** — `bg-ground` inside white card for clear contrast hierarchy
- **Reduced motion** — all transitions disabled via `prefers-reduced-motion`
- **Focus-visible** — brand-green keyboard focus ring on all interactive elements
- **Text selection color** — forest-100 matching the palette
- **Tab bar** — text-only (no emoji), `text-ink` active state for legibility

**Design tokens (final):**

| Name | Hex | Use |
|---|---|---|
| `ground` | `#F5F3EE` | Page background |
| `ink` | `#1A1916` | Primary text |
| `forest` | `#2A5F3C` | Accent, CTAs, active |
| `honey` | `#C17C2B` | Carbs, warning |
| `steel` | `#4A7FB5` | Protein |
| `mist` | `#928E86` | Secondary text, labels |

---

## Future Roadmap

**Deploy**
- Ship to Vercel — zero-config with Next.js, works immediately with `vercel deploy`
- Add `GEMINI_API_KEY` as an environment variable in the Vercel dashboard

**Data & history**
- Date picker to view and edit past days
- Weekly calorie + macro trend charts (7-day sparklines)
- CSV export for any date range

**Personalization**
- Custom macro targets (e.g. 30% protein goal)
- Custom quantity / serving size per log entry
- Favorite foods shortlist (pin frequently logged items)

**Nutrition lookup**
- Barcode scanning via device camera → USDA FoodData Central lookup
- Voice input: "I had a banana and two eggs for breakfast"

**Insights**
- Streak tracker: days logged in a row
- Average macros over last 7/30 days
- Pattern detection: "You eat more on Fridays"
