# ShopSphere - Micro-frontend E-commerce Platform

A modern e-commerce platform built with **micro-frontends** using **Module Federation**, React, TypeScript, and Material-UI. This project demonstrates enterprise-grade micro-frontend architecture with independent deployability, fault tolerance, and shared state management.

## 🏗️ Micro-frontend Architecture Concept

### What are Micro-frontends?

Micro-frontends extend the concept of microservices to frontend development. Instead of building a monolithic frontend application, we break it down into smaller, independent applications that work together to form a cohesive user experience.

### Key Benefits

1. **🚀 Independent Development**: Teams can work on different parts of the application independently
2. **⚡ Independent Deployment**: Applications can be deployed separately without affecting others
3. **🛡️ Fault Isolation**: Issues in one micro-frontend don't crash the entire application
4. **📈 Scalability**: Easy to scale individual parts of the application based on demand
5. **🔧 Technology Diversity**: Each micro-frontend can use different technologies if needed
6. **👥 Team Autonomy**: Different teams can own different micro-frontends end-to-end

### Our Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Container     │    │ Product Catalog  │    │      Cart       │    │    Checkout     │
│   (Host App)    │    │  (Remote App)    │    │  (Remote App)   │    │  (Remote App)   │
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

## 🛠️ Technology Stack

- **Framework**: React 18 + TypeScript
- **Bundler**: Webpack 5 with Module Federation
- **Styling**: Material-UI (MUI) v5 + Emotion
- **State Management**: Zustand (shared across micro-frontends)
- **Routing**: React Router v6
- **Package Manager**: pnpm with workspaces
- **Development**: Hot Module Replacement, Error Boundaries
- **Production**: Code splitting, Tree shaking, Bundle optimization

## 📁 Project Structure

```
shopsphere/
├── apps/                           # Micro-frontend applications
│   ├── container/                  # 🏠 Main shell app (host)
│   │   ├── src/
│   │   │   ├── components/         # Header, ErrorBoundary, Fallbacks
│   │   │   ├── types/              # Module Federation declarations
│   │   │   ├── App.tsx             # Main routing and layout
│   │   │   ├── bootstrap.tsx       # Async app initialization
│   │   │   └── index.tsx           # Entry point
│   │   ├── webpack.config.js       # Module Federation host config
│   │   └── package.json
│   ├── product-catalog/            # 📦 Product browsing micro-frontend
│   │   ├── src/
│   │   │   ├── components/         # ProductList, ProductCard, ProductGrid
│   │   │   ├── data/               # Mock product data
│   │   │   └── App.tsx
│   │   ├── webpack.config.js       # Exposes ProductList component
│   │   └── package.json
│   ├── cart/                       # 🛒 Shopping cart micro-frontend
│   │   ├── src/
│   │   │   ├── components/         # CartWidget, CartPage, CartView
│   │   │   └── App.tsx
│   │   ├── webpack.config.js       # Exposes CartWidget & CartPage
│   │   └── package.json
│   └── checkout/                   # 💳 Checkout process micro-frontend
│       ├── src/
│       │   ├── components/         # CheckoutPage, PaymentForm, ShippingForm
│       │   └── App.tsx
│       ├── webpack.config.js       # Exposes CheckoutPage component
│       └── package.json
├── packages/
│   └── shared/                     # 📚 Shared utilities and state
│       ├── src/
│       │   ├── types/              # TypeScript interfaces
│       │   ├── store/              # Zustand stores
│       │   ├── theme/              # MUI theme
│       │   └── index.ts
│       └── package.json
├── scripts/                        # 🛠️ Development and deployment scripts
│   ├── dev.sh                     # Start all micro-frontends
│   ├── deploy.sh                  # Deployment automation
│   └── health-check.sh            # Service health monitoring
├── .github/workflows/              # 🔄 CI/CD pipelines
│   ├── container.yml              # Container deployment
│   ├── product-catalog.yml        # Product catalog deployment
│   ├── cart.yml                   # Cart deployment
│   └── checkout.yml               # Checkout deployment
├── package.json                    # Root package.json with workspace config
├── pnpm-workspace.yaml            # pnpm workspace configuration
└── README.md                      # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js 18+** 
- **pnpm 8+**

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd shopsphere
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

### 🏃‍♂️ Running the Application

#### Start All Micro-frontends (Recommended)

```bash
pnpm dev
```

This command starts all micro-frontends simultaneously:
- **Container**: http://localhost:3000 (Main application)
- **Product Catalog**: http://localhost:3001 (Standalone)
- **Cart**: http://localhost:3002 (Standalone)
- **Checkout**: http://localhost:3003 (Standalone)

**Visit http://localhost:3000 to see the complete application!**

#### Alternative: Parallel Development

```bash
pnpm dev:parallel
```

Starts all apps in parallel using pnpm's built-in parallel execution.

## 🔧 Running Each App Separately

Each micro-frontend can be developed and tested independently:

### 1. Container App (Shell)
```bash
cd apps/container
pnpm dev
# Runs on http://localhost:3000
# Note: Remote micro-frontends must be running for full functionality
```

### 2. Product Catalog
```bash
cd apps/product-catalog
pnpm dev
# Runs on http://localhost:3001
# Standalone app with product browsing functionality
```

### 3. Shopping Cart
```bash
cd apps/cart
pnpm dev
# Runs on http://localhost:3002
# Standalone app with cart management
```

### 4. Checkout
```bash
cd apps/checkout
pnpm dev
# Runs on http://localhost:3003
# Standalone app with checkout process
```

### 5. Shared Package Development
```bash
cd packages/shared
pnpm dev
# Builds shared utilities in watch mode
```

## 🔗 How Module Federation Links Everything Together

### Module Federation Configuration

**Module Federation** is a Webpack 5 feature that enables JavaScript applications to dynamically load code from other applications at runtime.

#### 1. Container App (Host)
```javascript
// apps/container/webpack.config.js
new ModuleFederationPlugin({
  name: 'container',
  remotes: {
    productCatalog: 'productCatalog@http://localhost:3001/remoteEntry.js',
    cart: 'cart@http://localhost:3002/remoteEntry.js',
    checkout: 'checkout@http://localhost:3003/remoteEntry.js',
  },
  shared: {
    react: { singleton: true },
    'react-dom': { singleton: true },
    '@mui/material': { singleton: true },
    // ... other shared dependencies
  },
})
```

#### 2. Product Catalog (Remote)
```javascript
// apps/product-catalog/webpack.config.js
new ModuleFederationPlugin({
  name: 'productCatalog',
  filename: 'remoteEntry.js',
  exposes: {
    './ProductList': './src/components/ProductList',
  },
  shared: {
    react: { singleton: true },
    // ... same shared dependencies
  },
})
```

#### 3. Cart (Remote)
```javascript
// apps/cart/webpack.config.js
new ModuleFederationPlugin({
  name: 'cart',
  filename: 'remoteEntry.js',
  exposes: {
    './CartWidget': './src/components/CartWidget',
    './CartPage': './src/components/CartPage',
  },
  shared: { /* same as above */ },
})
```

#### 4. Checkout (Remote)
```javascript
// apps/checkout/webpack.config.js
new ModuleFederationPlugin({
  name: 'checkout',
  filename: 'remoteEntry.js',
  exposes: {
    './CheckoutPage': './src/components/CheckoutPage',
  },
  shared: { /* same as above */ },
})
```

### Dynamic Component Loading

The container app dynamically imports components from remote micro-frontends:

```typescript
// apps/container/src/App.tsx
import { lazy } from 'react';

// Lazy load components from remote micro-frontends
const ProductList = lazy(() => import('productCatalog/ProductList'));
const CartWidget = lazy(() => import('cart/CartWidget'));
const CartPage = lazy(() => import('cart/CartPage'));
const CheckoutPage = lazy(() => import('checkout/CheckoutPage'));

// Use in routing
<Route path="/" element={<ProductList />} />
<Route path="/cart" element={<CartPage />} />
<Route path="/checkout" element={<CheckoutPage />} />
```

### Shared Dependencies

All micro-frontends share common dependencies to avoid duplication:

- **React & React-DOM**: Single instance across all apps
- **Material-UI**: Consistent theming and components
- **React Router**: Shared routing functionality
- **Zustand Store**: Shared state management

### Error Boundaries & Fault Tolerance

Each micro-frontend is wrapped in error boundaries for fault isolation:

```typescript
// If cart service is down, show fallback UI
<ErrorBoundary fallback={<CartFallback />}>
  <Suspense fallback={<Loading />}>
    <CartWidget />
  </Suspense>
</ErrorBoundary>
```

## 🎯 Key Features

### 📦 Product Catalog
- Product browsing with search and filtering
- Category-based navigation
- Responsive product grid
- Add to cart functionality

### 🛒 Shopping Cart
- Cart widget in header with item count
- Full cart page with item management
- Quantity updates and item removal
- Real-time total calculations

### 💳 Checkout Process
- Multi-step checkout flow
- Shipping address form
- Payment information form
- Order review and confirmation

### 🔄 Shared Features
- **Persistent State**: Cart data persists across page reloads
- **Error Boundaries**: Graceful failure handling
- **Responsive Design**: Works on all device sizes
- **Loading States**: Professional loading indicators
- **Fault Tolerance**: App continues working even if services fail

## 🏗️ Production Build

Build all applications for production:

```bash
pnpm build
```

This creates optimized, minified bundles with:
- Code splitting and tree shaking
- Shared dependency optimization
- Module Federation remoteEntry.js files
- Production-ready assets

## 🧪 Testing & Development

### Health Checks
```bash
./scripts/health-check.sh development
```

### Deployment Testing
```bash
./scripts/deploy.sh all development
```

### Fault Tolerance Testing
1. Start all services with `pnpm dev`
2. Stop one service (e.g., cart)
3. See how the app gracefully handles the failure

## 📊 Architecture Benefits Demonstrated

1. **Independent Development**: Each team can work on their micro-frontend
2. **Independent Deployment**: Deploy cart without affecting product catalog
3. **Fault Isolation**: Cart service down? Product browsing still works
4. **Shared Dependencies**: Single React bundle shared across all apps
5. **Runtime Integration**: Components loaded dynamically at runtime
6. **Type Safety**: Full TypeScript support across federation boundaries

## 🛠️ Available Scripts

- `pnpm dev` - Start all applications in development mode
- `pnpm dev:parallel` - Start all apps in parallel
- `pnpm build` - Build all applications for production
- `pnpm build:shared` - Build only the shared package
- `pnpm clean` - Clean all build artifacts
- `pnpm lint` - Run linting across all applications
- `pnpm type-check` - Run TypeScript type checking

## 🚀 Deployment

This project includes production-ready CI/CD pipelines:

- **GitHub Actions**: Automated testing and deployment
- **Independent Pipelines**: Each micro-frontend has its own pipeline
- **Health Monitoring**: Automated health checks and rollback
- **Multi-Environment**: Development, staging, and production configs

See `DEPLOYMENT_STRATEGY.md` for detailed deployment documentation.

## 📚 Additional Documentation

- **`ARCHITECTURE.md`** - High-level architecture and structure overview
- **`MODULE_FEDERATION_GUIDE.md`** - Detailed Module Federation setup
- **`DEPLOYMENT_STRATEGY.md`** - Production deployment guide
- **`DEVELOPMENT.md`** - Development guidelines and best practices

## 🤝 Contributing

1. Follow the existing code structure and patterns
2. Ensure TypeScript types are properly defined
3. Add proper error handling and loading states
4. Test micro-frontend integration thoroughly
5. Update documentation as needed

## 📄 License

This project is for demonstration purposes.

---

**🎉 Congratulations!** You now have a fully functional micro-frontend architecture with Module Federation. Each part can be developed, tested, and deployed independently while working together seamlessly!