# Mirror — frontend

The browser side of Mirror: React + TypeScript + Vite, styled with Tailwind v4.
Type a BattleTag, the app fetches the canonical profile from the Mirror backend
(`:8000`) and reflects the stats back. Project-wide docs are canonical in the
repo's [`docs/`](../docs) — start with `architecture.md` and `style-guide.md`.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | rebuild `node_modules/` from `package.json` |
| `npm run dev` | dev server on `http://localhost:5173` (strict port) |
| `npm run build` | type-check (`tsc -b`) + production bundle into `dist/` |
| `npm run lint` | oxlint |
| `npm run preview` | serve the built `dist/` locally |

## Config

Copy `.env.example` to `.env` and adjust if needed. Frontend env values are
baked into the shipped JavaScript at build time — configuration only, never
secrets.

## Linting note

oxlint currently runs its default + react-hooks rules only. Type-aware rules
(`no-floating-promises`, `no-misused-promises`) need the `oxlint-tsgolint`
package and `"options": { "typeAware": true }` in `.oxlintrc.json` — a recorded
deferral in `docs/decisions.md` (Step 7 review).
