# AI Frontend Integration — 2026-06-23

## What Changed

The "Add Food" panel is now tabbed with three modes:

1. **Quick Add** (existing) — searchable grid of 24 preset foods
2. **Describe Meal** (new) — type a plain-English description, Gemini returns individual food items you can add one-by-one
3. **Photo** (new) — upload or take a photo, Gemini identifies all foods, shows a preview and item list, user can add all or individually

All three modes save to the same SQLite log via `POST /api/log`. AI items generate a unique `foodId` with an `ai-` prefix so they don't collide with preset food IDs.

## New Components

| File | Purpose |
|---|---|
| `src/components/AITextSearch.tsx` | Text input → `/api/ai/text` → item cards with individual Add buttons |
| `src/components/AIImageUpload.tsx` | File picker → image preview → `/api/ai/image` → item cards + "Add all" |

## Technical Decisions

### Tabbed layout over separate sections
Three stacked sections would make the page very long and clutter the initial view. Tabs keep the page compact and let users switch modes without scrolling.

### AI items saved individually, not as a single aggregate entry
Gemini returns multiple `items` for a meal. Saving each item separately matches how preset foods work (one row per food) and lets users delete individual items later.

### Image preview before analysis
Showing the photo before calling Gemini gives users a chance to cancel a bad shot. The ✕ button clears state without making an API call.

### "Add all" button on photo results
When Gemini correctly identifies a multi-item meal, "Add all" adds every detected item in one pass while still allowing selective adds.

### No post-add toast
The macro summary bar updates immediately after every add via `fetchEntries()`. The visible total change is sufficient feedback.

### Inline spinner per tab
AI calls take 1–3 seconds. An inline spinner in the active tab keeps the rest of the page (log, summary) accessible while waiting.
