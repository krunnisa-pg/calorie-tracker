# 2026-06-24 Ralph Loop Design Polish

## What Ralph Found

Running the Ralph Loop with the frontend-design skill revealed several gaps between the app's current state and a production-quality product:

1. **Off-palette colors** — `bg-sky-400` / `bg-sky-50` / `text-sky-600` were used for protein macros, leaking raw Tailwind defaults instead of the app's custom token system.
2. **Emoji icon box in header** — the 🌿 in a `bg-forest` box read as tutorial project, not a product. The header overall lacked typographic weight.
3. **Dense, cryptic macro notation** — FoodCard displayed macros as `P12 C34 F8`, which requires the user to decode abbreviations.
4. **Dashed border empty state** — the food log used `border-2 border-dashed` which is a classic placeholder pattern, not a finished product treatment.
5. **Flat calorie progress bar** — a solid `bg-forest` block with a color switch gave no continuous feedback about progress position.
6. **`tracking-widest uppercase` overuse** — the "ADDING TO" label pattern appeared in multiple places; this is a common AI-generated design signature.
7. **AI result items on `bg-stone-50`** — inside a white add panel card, this made them nearly invisible against the ground background.
8. **Invisible serving size text** — `text-stone-300` in FoodSearch cards was barely readable against the white card background.
9. **Emoji tabs** — ⚡✍️📷 emoji tab icons felt casual; plain text tabs are cleaner for a tool.

## What Was Improved

### Round 1 — Foundation
- Added `steel` color token (`#4A7FB5`, `#EDF3FA`, `#CFDDF0`) to replace off-palette sky colors for protein macros throughout the app.
- Redesigned the header: removed emoji icon box, made the app name `text-2xl font-bold`, added a clean SVG leaf mark in `bg-forest` circle, date shown as secondary `text-mist` text.
- Rewrote `FoodCard` macro display: replaced `P12 C34 F8` with color-coded `12g P · 34g C · 8g F` using `text-steel`, `text-honey`, `text-rose-400` respectively.
- Replaced dashed-border empty state with a clean white card + icon + directional copy.
- Changed "ADDING TO" uppercase tracking label to lowercase `text-xs text-mist "Logging to"`.
- Improved meal group header spacing and item count styling.
- Removed excessive `tracking-widest uppercase` from section labels.

### Round 2 — Signature Element
- Replaced flat solid calorie bar with a **gradient bar**: `linear-gradient(to right, #2A5F3C → #C17C2B → #F43F5E)` — the bar's width reveals more of the gradient as you eat, creating a continuous, premium feel. This is the design's single memorable element.
- Replaced dashed `border-2` image upload zone with a solid `bg-stone-50` surface with camera icon and clean hover state.
- Changed AI result item backgrounds from `bg-stone-50` to `bg-ground` for better visual hierarchy inside the white add panel.
- Cleaned up the tab bar: text-only tabs (removed emoji), narrowed active underline indicator (`left-4 right-4`), changed active color to `text-ink` for better legibility.
- Added `globals.css` base improvements: `::selection` color using `forest-100`, `*:focus-visible` ring using `forest` color, `prefers-reduced-motion` support.

### Round 3 — Consistency Pass
- Fixed FoodSearch card serving size: `text-stone-300` → `text-mist`, calorie display uses bold value + muted unit.
- Updated AI result items in both `AITextSearch` and `AIImageUpload` to use the same color-coded macro dot format as `FoodCard`.
- Refined calorie hero: `items-end` baseline alignment, `font-semibold` on the number, "remaining" → "left" for tighter copy, `font-mono font-semibold` on status line.
- Macro proportion bar: reduced height to `h-1.5` (complements the thicker `h-3` calorie bar), added `%` readout on right side.
- Macro tiles: `text-lg` value with inline `g` unit, `py-3` padding.

## Design Skill Verification

Checked against the frontend-design skill's quality criteria:

- **Subject-grounded palette** ✓ — warm stone + forest green reads as nutrition/nature without being generic
- **Typography** ✓ — DM Sans for hierarchy, DM Mono for numbers; clear size/weight scale
- **Structural devices encode meaning** ✓ — macro bar segments directly represent P/C/F proportions; calorie bar gradient encodes progress severity
- **Signature element** ✓ — gradient progress bar is the one memorable, non-templated element
- **Empty/loading/error states** ✓ — all three surfaces are handled with clear direction, no vague apologies
- **Reduced motion** ✓ — `prefers-reduced-motion` disables all transitions
- **Keyboard focus** ✓ — `focus-visible` ring in brand color on all interactive elements
- **Mobile** ✓ — max-w-2xl centered, delete buttons always visible on small screens, wrapping macro pills
