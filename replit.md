# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### TengriFlow (`artifacts/tengriflow`)
Smart tourism web platform for Kyrgyzstan. Frontend-only React + Vite SPA.

**Pages:**
- `/` — Home page with hero, features section, stats banner
- `/map` — Interactive Leaflet map with heatmap overlay, smart route planner, location popups, booking modal
- `/chat` — AI local guide "Tengri" chat interface with keyword-matching responses
- `/dashboard` — Impact dashboard with Recharts charts, community goals, spending analytics

**Key features:**
- Tengri mascot (inline SVG lynx with ak kalpak)
- Language switcher: EN / RU / KG (instant, no reload)
- Canvas-based crowd heatmap overlay on Leaflet map
- Smart route planner with polyline drawing
- Hidden Gems toggle switch
- Booking modal (date + people, simulated confirmation)
- Recharts analytics (LineChart, AreaChart)
- Forest green design system

**Dependencies:** leaflet, @types/leaflet, recharts, framer-motion, wouter
