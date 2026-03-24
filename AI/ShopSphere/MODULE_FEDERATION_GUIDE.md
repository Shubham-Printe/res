# Module Federation Setup Guide

## Overview

This project uses **Webpack 5 Module Federation** to create a true micro-frontend architecture where each application can be developed, deployed, and scaled independently.

## Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Container     │    │ Product Catalog  │    │      Cart       │    │    Checkout     │
│   (Host)        │    │    (Remote)      │    │    (Remote)     │    │    (Remote)     │
│   Port: 3000    │    │   Port: 3001     │    │   Port: 3002    │    │   Port: 3003    │
└─────────────────┘    └──────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │                       │
         └───────────────────────┼───────────────────────┼───────────────────────┘
                                 │                       │
                    ┌─────────────▼───────────────────────▼─────────────┐
                    │              Shared Dependencies              │
                    │  React, React-DOM, MUI, Emotion, Router      │
                    └───────────────────────────────────────────────┘
```

## Configuration Details

### 1. Product Catalog (Remote)

**File:** `apps/product-catalog/webpack.config.js`

```javascript
new ModuleFederationPlugin({
  name: 'productCatalog',
  filename: 'remoteEntry.js',
  exposes: {
    './ProductCatalogApp': './src/App',        // Full standalone app
    './ProductList': './src/components/ProductList', // Component for container
  },
  shared: {
    react: { singleton: true, requiredVersion: '^18.2.0' },
    'react-dom': { singleton: true, requiredVersion: '^18.2.0' },
    'react-router-dom': { singleton: true, requiredVersion: '^6.15.0' },
    '@mui/material': { singleton: true, requiredVersion: '^5.14.0' },
    '@emotion/react': { singleton: true, requiredVersion: '^11.11.0' },
    '@emotion/styled': { singleton: true, requiredVersion: '^11.11.0' },
  },
})
```

**Exposed Components:**
- `./ProductCatalogApp` - Full standalone application
- `./ProductList` - Product listing component for container

### 2. Cart (Remote)

**File:** `apps/cart/webpack.config.js`

```javascript
new ModuleFederationPlugin({
  name: 'cart',
  filename: 'remoteEntry.js',
  exposes: {
    './CartApp': './src/App',                    // Full standalone app
    './CartWidget': './src/components/CartWidget', // Header widget
    './CartPage': './src/components/CartPage',     // Full cart page
  },
  shared: {
    react: { singleton: true, requiredVersion: '^18.2.0' },
    'react-dom': { singleton: true, requiredVersion: '^18.2.0' },
    'react-router-dom': { singleton: true, requiredVersion: '^6.15.0' },
    '@mui/material': { singleton: true, requiredVersion: '^5.14.0' },
    '@emotion/react': { singleton: true, requiredVersion: '^11.11.0' },
    '@emotion/styled': { singleton: true, requiredVersion: '^11.11.0' },
  },
})
```

**Exposed Components:**
- `./CartApp` - Full standalone application
- `./CartWidget` - Cart icon with badge for header
- `./CartPage` - Full cart management page

### 3. Checkout (Remote)

**File:** `apps/checkout/webpack.config.js`

```javascript
new ModuleFederationPlugin({
  name: 'checkout',
  filename: 'remoteEntry.js',
  exposes: {
    './CheckoutApp': './src/App',                      // Full standalone app
    './CheckoutPage': './src/components/CheckoutPage', // Checkout component
  },
  shared: {
    react: { singleton: true, requiredVersion: '^18.2.0' },
    'react-dom': { singleton: true, requiredVersion: '^18.2.0' },
    'react-router-dom': { singleton: true, requiredVersion: '^6.15.0' },
    '@mui/material': { singleton: true, requiredVersion: '^5.14.0' },
    '@emotion/react': { singleton: true, requiredVersion: '^11.11.0' },
    '@emotion/styled': { singleton: true, requiredVersion: '^11.11.0' },
  },
})
```

**Exposed Components:**
- `./CheckoutApp` - Full standalone application
- `./CheckoutPage` - Checkout flow component

### 4. Container (Host)

**File:** `apps/container/webpack.config.js`

```javascript
new ModuleFederationPlugin({
  name: 'container',
  remotes: {
    productCatalog: 'productCatalog@http://localhost:3001/remoteEntry.js',
    cart: 'cart@http://localhost:3002/remoteEntry.js',
    checkout: 'checkout@http://localhost:3003/remoteEntry.js',
  },
  shared: {
    react: { singleton: true, requiredVersion: '^18.2.0' },
    'react-dom': { singleton: true, requiredVersion: '^18.2.0' },
    'react-router-dom': { singleton: true, requiredVersion: '^6.15.0' },
    '@mui/material': { singleton: true, requiredVersion: '^5.14.0' },
    '@emotion/react': { singleton: true, requiredVersion: '^11.11.0' },
    '@emotion/styled': { singleton: true, requiredVersion: '^11.11.0' },
  },
})
```

**Remote Consumption:**
- Dynamically loads components from all micro-frontends
- Manages routing and layout
- Provides error boundaries and loading states

## Component Usage in Container

### Dynamic Imports

```typescript
// Lazy load micro-frontend components
const ProductList = lazy(() => import('productCatalog/ProductList'));
const CartWidget = lazy(() => import('cart/CartWidget'));
const CartPage = lazy(() => import('cart/CartPage'));
const CheckoutPage = lazy(() => import('checkout/CheckoutPage'));
```

### TypeScript Declarations

**File:** `apps/container/src/types/module-federation.d.ts`

```typescript
declare module 'productCatalog/ProductList' {
  const ProductList: React.ComponentType;
  export default ProductList;
}

declare module 'cart/CartWidget' {
  const CartWidget: React.ComponentType;
  export default CartWidget;
}

declare module 'cart/CartPage' {
  const CartPage: React.ComponentType;
  export default CartPage;
}

declare module 'checkout/CheckoutPage' {
  const CheckoutPage: React.ComponentType;
  export default CheckoutPage;
}
```

## Key Benefits

### 1. **Independent Development**
- Each team can work on their micro-frontend independently
- Different release cycles and deployment schedules
- Technology stack flexibility (within shared constraints)

### 2. **Runtime Integration**
- Components loaded dynamically at runtime
- No build-time dependencies between micro-frontends
- True micro-frontend architecture

### 3. **Shared Dependencies**
- Single instance of React, MUI, etc. across all apps
- Reduced bundle size and memory usage
- Consistent styling and behavior

### 4. **Fault Isolation**
- If one micro-frontend fails, others continue working
- Error boundaries prevent cascading failures
- Graceful degradation with fallback UIs

### 5. **Scalability**
- Easy to add new micro-frontends
- Independent scaling of different features
- Team autonomy and ownership

## Development Workflow

### Starting All Services
```bash
pnpm dev  # Starts all micro-frontends simultaneously
```

### Starting Individual Services
```bash
# Product Catalog only
cd apps/product-catalog && pnpm dev

# Cart only  
cd apps/cart && pnpm dev

# Checkout only
cd apps/checkout && pnpm dev

# Container only
cd apps/container && pnpm dev
```

### Testing Micro-Frontend Isolation
1. Start all services
2. Stop individual services to test error boundaries
3. Verify graceful degradation and fallback UIs

## Production Considerations

### 1. **Deployment Strategy**
- Each micro-frontend deployed independently
- Container app updated with new remote URLs
- Blue-green deployments for zero downtime

### 2. **Versioning**
- Semantic versioning for exposed components
- Backward compatibility considerations
- Version pinning in shared dependencies

### 3. **Performance**
- Lazy loading reduces initial bundle size
- Shared dependencies cached across apps
- Code splitting at micro-frontend boundaries

### 4. **Monitoring**
- Individual micro-frontend health checks
- Error tracking per micro-frontend
- Performance monitoring for remote loading

## Best Practices Implemented

✅ **Singleton Shared Dependencies** - Prevents duplicate React instances
✅ **Version Requirements** - Ensures compatibility across micro-frontends  
✅ **Error Boundaries** - Graceful failure handling
✅ **TypeScript Support** - Full type safety across federation
✅ **Hot Module Replacement** - Fast development experience
✅ **SPA Routing** - Proper client-side routing support
✅ **Component Isolation** - Clean separation of concerns
✅ **Fallback UIs** - Professional error handling

This Module Federation setup provides a robust, scalable, and maintainable micro-frontend architecture that can grow with your application needs.
