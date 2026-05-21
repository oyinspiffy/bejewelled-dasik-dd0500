# AGENTS.md

This document provides an overview of the project structure for developers and AI agents working on this codebase.

## Project Overview

LearnPath is an online learning platform landing site built with TanStack Start on Netlify. It is a marketing and conversion-focused frontend showcasing courses, features, and pricing for an e-learning product.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Icons | Lucide React |
| Language | TypeScript 5.9 (strict) |
| Deployment | Netlify |

## Directory Structure

```
├── public/
│   └── favicon.ico
├── src/
│   ├── routes/
│   │   ├── __root.tsx   # Root layout: <html>, <head>, sticky nav bar, shared shell
│   │   ├── index.tsx    # Homepage: hero, features, courses, stats, pricing, CTA, footer
│   │   └── faq.tsx      # FAQ accordion page
│   ├── router.tsx       # TanStack Router setup
│   └── styles.css       # Tailwind import + base font styles
├── AGENTS.md
├── README.md
├── netlify.toml
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Key Concepts

### File-Based Routing (TanStack Router)

Routes are defined by files in `src/routes/`:
- `__root.tsx` — Root layout wrapping all pages; contains the sticky `<Nav>` component
- `index.tsx` — Route for `/`
- `faq.tsx` — Route for `/faq`

New routes: add a file in `src/routes/`, e.g. `courses.tsx` → `/courses`.

Always use `Link` from `@tanstack/react-router` for internal navigation.

### Navigation

The sticky nav is rendered inside the `shellComponent` in `__root.tsx`, making it global. In-page section links use HTML anchor IDs (`#features`, `#courses`, `#pricing`).

## Coding Conventions

### Styling
- Tailwind CSS utility classes only — no CSS modules or styled-components
- Primary brand color: `indigo-*`
- Text and backgrounds: `gray-*`
- Cards: `rounded-xl border bg-white hover:shadow-md transition-shadow`
- Highlighted tier: `border-2 border-indigo-500 bg-indigo-600 text-white`
- Buttons: `px-6 py-2.5 rounded-xl font-semibold` + color variant

### Naming
- Components: PascalCase
- Utilities/hooks: camelCase
- Routes: kebab-case files

### TypeScript
- Strict mode enabled
- No `@/` path alias configured — use relative imports or `src/` paths
- Type-only imports with `type` keyword where applicable

## Non-Obvious Decisions

- **No database yet**: All content (course cards, FAQs, pricing) is static inline data. To add dynamic content, use the `netlify-database` skill and define a schema in `db/schema.ts`.
- **Anchor-based scroll nav**: Section links use `href="/#features"` etc. rather than TanStack routes, since these are in-page sections on the homepage.

## Adding Features

| Feature | Skill to read |
|---------|--------------|
| Contact/lead forms | `netlify-forms-tanstack` — must run `node scripts/enable.cjs` after |
| Authentication | `tanstack-start-identity` |
| API / server functions | `tanstack-start-server-functions`, `tanstack-start-api-routes` |
| Database (Postgres) | `netlify-database` — define schema in `db/schema.ts` |
| Loaders / data fetching | `tanstack-start-loaders` |

## Development Commands

```bash
npm run dev      # Start dev server on port 3000
npm run build    # Production build
netlify dev      # Dev server with Netlify feature emulation (port 8888)
```
