# ShopSphere Architecture Overview

This document explains the structure of the ShopSphere monorepo, how the micro-frontends integrate via Module Federation, and the role of the shared package, theming, and routing/auth.

## Monorepo Layout

```
ShopSphere/
├─ apps/                     # Micro-frontend applications
│  ├─ container/             # Host shell (routing, layout, composition)
│  ├─ product-catalog/       # Product browsing (remote)
│  ├─ cart/                  # Shopping cart (remote)
│  ├─ checkout/              # Checkout flow (remote)
│  ├─ auth/                  # Authentication MFE (remote/standalone)
│  └─ orders/                # Orders MFE (remote/standalone)
├─ packages/
│  └─ shared/                # Shared theme, types, and stores
├─ scripts/                  # Dev & CI helpers
└─ pnpm-workspace.yaml       # Workspace configuration
```

## Micro-frontend Integration (Module Federation)

- The `container` app is the host that composes remote MFEs at runtime.
- Remotes expose components (e.g., `productCatalog/ProductList`) in their Webpack config.
- The container lazy-loads remote components and renders them within routes.
- Shared dependencies (React, MUI, Emotion, Router) are singletons to avoid duplicates.

High-level flow:
1. User navigates in the container.
2. Container lazy-loads remote components.
3. Error boundaries provide isolation/fallbacks if a remote is unavailable.

## Shared Package (`packages/shared`)

- `theme/`: central MUI theme for a unified look and feel.
- `types/`: TypeScript interfaces used by MFEs (e.g., `Product`, `CartItem`, `Order`).
- `store/`: Zustand stores for shared state patterns when needed.
- `index.ts`: re-exports to enable `import { theme } from '@shopsphere/shared'`.

Build: `pnpm -w --filter @shopsphere/shared build`

## Theming

- All apps should wrap their root with MUI `ThemeProvider` using `@shopsphere/shared` `theme`.
- The theme is Apple-inspired: system fonts, subtle grayscale backgrounds, minimal shadows, frosted header, Apple blue accents.
- Use `CssBaseline` to normalize styles.

## Routing and Auth

- Container routes map to lazy-loaded remote components.
- Protected routes wrap sensitive pages (e.g., checkout, profile).
- Auth flow (in `apps/auth`):
  - `LoginForm` → `AuthProvider.login` → `authService` (mock) → tokens in `localStorage` → redirect to profile.
  - `ProtectedRoute` checks authentication and role if required.

## Data and State

- Product data: mock data in `product-catalog` for demo purposes.
- Cart, user, and other state may use Zustand stores (see `packages/shared/src/store`).
- Services (e.g., `authService`) currently mock network calls; swap for real APIs later.

## Error Boundaries and Fallbacks

- Critical container routes are wrapped in error boundaries with per-MFE fallbacks.
- If a remote fails to load, the rest of the app remains functional.

## Development & Scripts

- Install: `pnpm install`
- Start all: `./scripts/dev.sh` (or `pnpm dev` if provided)
- Start individual app: `cd apps/<name> && pnpm dev`
- Build all: `pnpm build`
- Build shared: `pnpm -w --filter @shopsphere/shared build`

## Production Build

- Each app builds with Webpack 5 and outputs optimized bundles.
- Remotes emit `remoteEntry.js` for Module Federation.
- The container references remote entries at runtime.

## Conventions

- Use TypeScript across apps and shared code.
- Keep shared contracts in `packages/shared` to avoid drift.
- Prefer the shared theme for consistent UI.
- Favor error boundaries and lazy-loaded remotes for resilience.

## Extending the System

- Add a new MFE under `apps/<new-app>` with its own Webpack Module Federation config.
- Expose components needed by the container.
- Register the remote in the container’s MF configuration and routes.
- Reuse `@shopsphere/shared` theme, types, and stores.

---

For setup and operational details, see:
- `README.md` (overview, scripts)
- `MODULE_FEDERATION_GUIDE.md` (federation setup)
- `DEVELOPMENT.md` (dev workflows)
- `DEPLOYMENT_STRATEGY.md` (CI/CD and environments)

