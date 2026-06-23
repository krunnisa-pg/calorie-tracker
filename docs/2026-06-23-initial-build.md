# Initial Build — 2026-06-23

## What Was Built

A full-stack single-page calorie tracker:

- 24 preset foods (chicken, rice, eggs, salmon, etc.) with accurate macro data
- Real-time search/filter over food grid
- Click to add food to today's log; click ✕ to remove
- Daily calorie + protein/carbs/fat totals updated instantly
- SQLite persistence — log survives page refresh and server restart
- API: GET/POST `/api/log`, DELETE `/api/log/:id`

## Technical Decisions

### Next.js 14 App Router
Chosen for built-in API routes (no separate Express server needed) and TypeScript support out of the box. App Router is the current default and gives co-located route handlers next to the UI.

### better-sqlite3 over Prisma
The data model is one table with no relations. Prisma's migration overhead and ORM abstraction would be unnecessary complexity. better-sqlite3 is synchronous, fast, and requires zero configuration beyond `npm install`.

### SQLite over localStorage
localStorage is browser-only, has a ~5 MB limit, and is invisible to server-side code. SQLite runs server-side, survives different browsers/tabs, and scales naturally if date-range queries or CSV export are added later.

### Manual scaffold over create-next-app
`create-next-app` refuses to run in a non-empty directory. The project already had `.env` and `.gitignore` files, so all scaffold files (package.json, tsconfig.json, tailwind.config.ts, etc.) were written manually to match the exact output of create-next-app.

### Single page, no routing
The spec is a single daily view. Adding routing before it's needed would be premature. Next.js routing can be extended with minimal effort when date navigation is added.

### No state management library
All state is `useState` + `useEffect` in `page.tsx`. With one data entity and no cross-component mutations, a global store (Zustand, Redux) would be over-engineering.

### Tailwind CSS
Co-located styling, no CSS files to maintain, design system built in. No custom brand constraints that would favour CSS-in-JS.

## Known Limitations

- Quantity is fixed at 1 serving per click (custom quantity not yet implemented)
- No date picker — always shows today
- No calorie goal or progress bar
