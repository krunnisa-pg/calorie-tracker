# Calorie Tracker — Build Summary

## What We Built

A complete single-page calorie tracking web app. No accounts, no login — open it and start logging. Built in one session, production-quality design.

**Stack**: Next.js 14 · TypeScript · Tailwind CSS · SQLite · Gemini AI

**Core screens** (all on one page):
- **Macro summary** — big calorie number against your daily goal, colored progress bar, macro proportion visualization (P/C/F as color segments)
- **Add food panel** — tabbed with three modes: Quick Add, Describe Meal, Photo
- **Today's log** — entries grouped by meal: Breakfast, Lunch, Dinner, Snack

**The three ways to add food:**
1. **Quick Add** — searchable grid of 24 common foods with instant add and flash confirmation
2. **Describe Meal** — type anything natural ("grilled chicken with rice and salad"), Gemini estimates each component with calories + macros, you add items individually or all at once
3. **Photo** — upload a meal photo, Gemini identifies the foods, shows a preview list, you confirm before adding

**Data**: SQLite database in `.data/calorie-tracker.db` (gitignored). Schema: one `log_entries` table with food name, macros, meal type, date, and creation time.

---

## What We Improved

Three passes of iterative design polish guided by the artifact-design skill:

**Pass 1 — Core features added**
- Daily calorie goal with color-coded progress bar (green → amber → red at 75%/95%)
- Meal categories: Breakfast, Lunch, Dinner, Snack — auto-guessed by time of day
- Food log grouped by meal with per-group calorie totals
- Goal stored in `localStorage` and click-to-edit inline

**Pass 2 — Design review fixes**
- Tailwind color tokens moved to proper nested objects (resolved JIT ambiguity)
- Mobile delete: always visible on touch devices, hover-only on desktop
- Goal affordance: pencil icon makes it obvious the number is editable
- Tab bar: underline-only active indicator (removed redundant background fill)
- Meal pill bar: `flex-wrap` for narrow viewports

**Pass 3 — Interaction details**
- Quick Add cards flash "Added!" for 800ms after click
- AI result items show "✓ Added" state for 1.8s after adding
- "Add all" button shows "All added" with checkmark after use
- Food grid has a gradient fade at the bottom to indicate scrollability

**Design choices that make it distinctive:**
- Warm stone background (`#F5F3EE`) — not generic white, not trendy cream
- Forest green (`#2A5F3C`) — deeper and more natural than Tailwind's green-500
- DM Mono for all numeric values — makes the tracker feel like a precision instrument
- Macro proportion bar — shows the story of your day, not just three isolated numbers

---

## Future Roadmap

**Deploy**
- Ship to Vercel — zero-config with Next.js, works immediately with `vercel deploy`
- Add a `GEMINI_API_KEY` environment variable in the Vercel dashboard

**Data & history**
- Date picker to view and edit past days
- Weekly calorie + macro trend charts (7-day sparklines)
- CSV export for any date range

**Personalization**
- User preferences: custom calorie goal, macro targets (e.g. 30% protein)
- Custom quantity / serving size per log entry
- Favorite foods shortlist (pin frequently logged foods)

**Nutrition lookup**
- Barcode scanning via device camera → USDA FoodData Central lookup
- Restaurant menu integration (chain restaurants with published nutrition data)
- Voice input: "I had a banana and two eggs for breakfast"

**Insights**
- Streak tracker: how many days you've logged
- Average macros over last 7/30 days
- "You usually eat more on Fridays" pattern detection
