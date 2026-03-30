# Pretext Code Wall

A **finance-style dashboard** built to demonstrate **accurate text measurement** for masonry-style card layouts. The default experience uses [**@chenglou/pretext**](https://github.com/chenglou/pretext) so card heights match real line breaks and wrapping; a **Legacy** mode uses simpler heuristics so you can compare side by side.

## What you get

- **Masonry column grid** of KPI and insight cards, with heights driven by measured description (and optional expanded) text — cards line up cleanly without guessing line counts from character length.
- **Two layout modes** (toggle in the header):
  - **Pretext** (`/pretext`) — `prepare` / `layoutWithLines` with Geist Variable, aligned with the same font CSS used in the UI.
  - **Legacy** (`/old`) — naive metrics for contrast; useful when explaining why canvas-accurate measurement matters.
- **Rich cards** — sparklines, bar charts, donut charts, and area series via [Recharts](https://recharts.org); sample tables and long-form “Show more” copy.
- **Category filters** — Overview, Markets, Portfolio, Activity, Research.
- **Debug mode** — surface layout metrics while tuning the grid.
- **Polished UI** — Tailwind CSS, [Framer Motion](https://www.framer.com/motion/) transitions, [Geist Variable](https://vercel.com/font) via Fontsource, [Lucide](https://lucide.dev) icons.

## Tech stack

| Area        | Choice                          |
| ----------- | ------------------------------- |
| App         | React 19, TypeScript, Vite 8    |
| Routing     | React Router 7                  |
| Styling     | Tailwind CSS 3, PostCSS         |
| Charts      | Recharts 3                      |
| Text layout | `@chenglou/pretext`             |

## Getting started

```bash
npm install
npm run dev
```

Open the URL Vite prints (typically `http://localhost:5173`). The root path redirects to `/pretext`.

```bash
npm run build   # production build
npm run preview # serve dist locally
npm run lint    # ESLint
```

## Routes

| Path       | Purpose                                      |
| ---------- | -------------------------------------------- |
| `/`        | Redirects to `/pretext`                        |
| `/pretext` | Dashboard with Pretext-based layout metrics  |
| `/old`     | Same UI with legacy (heuristic) height model |

## Project layout (high level)

- `src/pages/` — `PretextDashboardPage` and `LegacyDashboardPage` wire shell state + metrics hooks into `DashboardView`.
- `src/hooks/usePretextLayout.ts` — prepares card copy and computes per-card heights/line counts for the grid.
- `src/hooks/useNaiveLayoutMetrics.ts` — legacy counterpart for `/old`.
- `src/lib/pretext.ts` — font constants and thin wrappers around Pretext APIs (must stay in sync with CSS font rules).
- `src/data/dashboard.ts` — card definitions (categories, KPIs, chart data, expanded text).
- `src/components/` — grid, cards, charts, chrome (header, control bar, footer).

---

This repo is a focused demo: same dashboard shell, two ways to measure text — one faithful to how the browser lays out type, one approximate — so the difference in masonry alignment is easy to see.
