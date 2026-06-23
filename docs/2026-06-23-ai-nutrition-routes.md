# AI Nutrition Routes — 2026-06-23

## What Was Added

Two new API routes that use Gemini (`gemini-2.5-flash-lite`) to analyze food and return structured nutrition data:

- `POST /api/ai/text` — accepts a text description (e.g. "bowl of oatmeal with banana"), returns calorie and macro breakdown
- `POST /api/ai/image` — accepts a meal photo (`multipart/form-data`, field `image`), Gemini identifies foods and estimates macros

Both return the same `AIFoodResult` shape so the frontend can consume them identically in the next step.

## New Files

| File | Purpose |
|---|---|
| `src/lib/gemini.ts` | SDK init + `analyzeText()` + `analyzeImage()` helpers |
| `src/app/api/ai/text/route.ts` | POST handler: text → nutrition |
| `src/app/api/ai/image/route.ts` | POST handler: image → nutrition |

## Technical Decisions

### @google/generative-ai SDK over raw fetch
The official SDK handles auth, retries, and the multipart content format for images. Raw fetch would require manually building the Gemini request body for inline image data.

### gemini-2.5-flash-lite model
Fast and cost-efficient for nutrition estimation — no deep reasoning required. The structured JSON prompt constrains output to a predictable, parseable shape.

### Shared gemini.ts module
Both routes import `analyzeText` and `analyzeImage` from one file. Prompt engineering and model config live in one place; changing the model or refining the prompt requires editing only `src/lib/gemini.ts`.

### Structured JSON prompt over function calling
Gemini function calling adds latency and SDK complexity. A strict schema prompt with `parseGeminiJSON()` (strips accidental markdown fences) is simpler and equally reliable for this fixed output shape.

### Image route uses base64 inline data
Gemini `inlineData` format takes base64 + MIME type directly. The Gemini File API would require an extra upload round-trip and is only needed for files >20 MB — overkill for meal photos.

### MIME type allowlist (jpeg, png, webp, heic)
Returns HTTP 415 for unsupported types, giving the frontend a clear signal to display a useful error rather than a generic 500.

## Known Limitations

- No response caching — every request hits Gemini
- Calorie estimates are approximate; Gemini is not a certified nutritional database
- Image analysis accuracy depends on photo quality and food visibility
