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

## Artifacts

### svelte-shop (artifacts/svelte-shop)
- **Framework**: Svelte 5 (runes-based: $state, $props, $derived, $effect)
- **Styling**: Tailwind CSS v4, warm amber/orange theme, Playfair Display + Inter fonts
- **Routing**: Custom SPA router (no SvelteKit)
- **API Base**: `/api` — points to the Express API server

#### Pages
- `/` — Home / hero + featured products
- `/products` — Product listing with search
- `/products/:id` — Product detail
- `/login` — Login form
- `/register` — Registration form (with optional address)
- `/orders` — User's order history
- `/orders/:id` — Order detail with status progress
- `/checkout` — Checkout form (shipping + payment)
- `/contact` — Contact form
- `/admin/products` — Admin: manage products (CRUD)
- `/admin/orders` — Admin: view/update all orders
- `/admin/messages` — Admin: read contact messages

#### Key Files
- `src/main.ts` — Svelte 5 mount() entrypoint
- `src/App.svelte` — SPA router shell
- `src/lib/api.ts` — All API calls (auth, products, orders, contact, health)
- `src/lib/router.svelte.ts` — Lightweight $state router
- `src/lib/utils.ts` — Formatting helpers
- `src/stores/auth.svelte.ts` — Auth store (login, register, logout, me)
- `src/stores/cart.svelte.ts` — Cart store with item management
- `src/stores/toast.svelte.ts` — Toast notification store
- `src/components/` — Reusable components (Navbar, CartDrawer, ProductCard, Modal, etc.)
- `src/pages/` — Page components
- `src/pages/admin/` — Admin-only pages

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally
- `pnpm --filter @workspace/svelte-shop run dev` — run the Svelte shop frontend

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
