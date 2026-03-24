# Development Guide

## Quick Start

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Start development environment:**
   ```bash
   pnpm dev
   ```
   This will start all micro-frontends and the container app.

3. **Open your browser:**
   - Main app: http://localhost:3000
   - Product Catalog: http://localhost:3001 (standalone)
   - Cart: http://localhost:3002 (standalone)
   - Checkout: http://localhost:3003 (standalone)

## Development Workflow

### Starting Individual Apps

```bash
# Container app only
cd apps/container && pnpm dev

# Product catalog only
cd apps/product-catalog && pnpm dev

# Cart only
cd apps/cart && pnpm dev

# Checkout only
cd apps/checkout && pnpm dev
```

### Building

```bash
# Build all apps
pnpm build

# Build shared package only
pnpm build:shared

# Clean all builds
pnpm clean
```

### Code Quality

```bash
# Type checking
pnpm type-check

# Linting
pnpm lint
```

## Architecture Overview

### Module Federation Setup

Each micro-frontend exposes its main component:
- `productCatalog/ProductCatalogApp`
- `cart/CartApp`
- `checkout/CheckoutApp`

The container app consumes these remote modules and orchestrates the routing.

### Shared Dependencies

The following dependencies are shared across all micro-frontends:
- React & React DOM
- React Router
- Material-UI
- Emotion (styling)

### State Management

- **Zustand stores** are shared via the `@shopsphere/shared` package
- **Cart state** persists across page reloads
- **User state** includes shipping address information

## Adding New Features

### Adding a New Micro-frontend

1. Create new app directory: `apps/new-app/`
2. Copy package.json and webpack.config.js from existing app
3. Update ports and module names
4. Add to container app's webpack remotes
5. Create route in container app

### Adding Shared Utilities

1. Add to `packages/shared/src/`
2. Export from `packages/shared/src/index.ts`
3. Build shared package: `pnpm build:shared`
4. Use in micro-frontends: `import { ... } from '@shopsphere/shared'`

## Troubleshooting

### Module Federation Issues

- Ensure all micro-frontends are running before accessing container app
- Check browser console for federation loading errors
- Verify shared dependency versions match across apps

### Build Issues

- Build shared package first: `pnpm build:shared`
- Clear node_modules and reinstall if needed: `rm -rf node_modules && pnpm install`

### Port Conflicts

Default ports:
- Container: 3000
- Product Catalog: 3001
- Cart: 3002
- Checkout: 3003

Change ports in webpack.config.js if needed.

## Testing the Application

1. **Browse Products**: Navigate to home page, search and filter products
2. **Add to Cart**: Click "Add to Cart" on any product
3. **View Cart**: Click cart icon in header, modify quantities
4. **Checkout**: Click "Proceed to Checkout", fill forms, place order

## Performance Considerations

- Micro-frontends load lazily when needed
- Shared dependencies reduce bundle duplication
- Each app can be deployed independently
- Error boundaries prevent cascade failures
