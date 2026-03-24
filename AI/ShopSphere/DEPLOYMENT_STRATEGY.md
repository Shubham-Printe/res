# Micro-Frontend Deployment Strategy

## Overview

This deployment strategy enables **independent deployability** of each micro-frontend, allowing teams to deploy changes without affecting other applications. Each micro-frontend can be built, tested, and deployed separately while the container dynamically loads the latest versions.

## Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Container     │    │ Product Catalog  │    │      Cart       │    │    Checkout     │
│   (Host App)    │    │  (Remote App)    │    │  (Remote App)   │    │  (Remote App)   │
│                 │    │                  │    │                 │    │                 │
│  Loads remotes  │◄───┤  remoteEntry.js  │    │  remoteEntry.js │    │  remoteEntry.js │
│  dynamically    │    │                  │    │                 │    │                 │
└─────────────────┘    └──────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │                       │
         │                       │                       │                       │
    ┌────▼────┐             ┌────▼────┐             ┌────▼────┐             ┌────▼────┐
    │   CDN   │             │   CDN   │             │   CDN   │             │   CDN   │
    │ /shell  │             │/catalog │             │ /cart   │             │/checkout│
    └─────────┘             └─────────┘             └─────────┘             └─────────┘
```

## Deployment Environments

### Development
- **Local Development**: `http://localhost:300X/remoteEntry.js`
- **Dev Environment**: `https://dev-catalog.shopsphere.com/remoteEntry.js`

### Staging
- **Staging Environment**: `https://staging-catalog.shopsphere.com/remoteEntry.js`

### Production
- **Production Environment**: `https://catalog.shopsphere.com/remoteEntry.js`
- **CDN Distribution**: Global edge locations for optimal performance

## CI/CD Pipeline Strategy

### 1. Individual Micro-Frontend Pipelines

Each micro-frontend has its own CI/CD pipeline that triggers only when changes are made to that specific application.

#### Product Catalog Pipeline

**File:** `.github/workflows/product-catalog.yml`

```yaml
name: Product Catalog CI/CD

on:
  push:
    paths:
      - 'apps/product-catalog/**'
      - 'packages/shared/**'
  pull_request:
    paths:
      - 'apps/product-catalog/**'
      - 'packages/shared/**'

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - name: Checkout code
      uses: actions/checkout@v3
      
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'pnpm'
        
    - name: Install pnpm
      run: npm install -g pnpm
      
    - name: Install dependencies
      run: pnpm install
      
    - name: Build shared package
      run: pnpm run build:shared
      
    - name: Build product catalog
      run: |
        cd apps/product-catalog
        pnpm run build
        
    - name: Run tests
      run: |
        cd apps/product-catalog
        pnpm run test
        
    - name: Deploy to S3/CDN
      run: |
        aws s3 sync apps/product-catalog/dist s3://shopsphere-catalog-${{ github.ref_name }}/ --delete
        aws cloudfront create-invalidation --distribution-id ${{ secrets.CATALOG_CLOUDFRONT_ID }} --paths "/*"
      env:
        AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
        AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
        
    - name: Update deployment status
      run: |
        echo "Product Catalog deployed to: https://catalog-${{ github.ref_name }}.shopsphere.com/"
```

#### Cart Pipeline

**File:** `.github/workflows/cart.yml`

```yaml
name: Cart CI/CD

on:
  push:
    paths:
      - 'apps/cart/**'
      - 'packages/shared/**'
  pull_request:
    paths:
      - 'apps/cart/**'
      - 'packages/shared/**'

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - name: Checkout code
      uses: actions/checkout@v3
      
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'pnpm'
        
    - name: Install pnpm
      run: npm install -g pnpm
      
    - name: Install dependencies
      run: pnpm install
      
    - name: Build shared package
      run: pnpm run build:shared
      
    - name: Build cart
      run: |
        cd apps/cart
        pnpm run build
        
    - name: Run tests
      run: |
        cd apps/cart
        pnpm run test
        
    - name: Deploy to S3/CDN
      run: |
        aws s3 sync apps/cart/dist s3://shopsphere-cart-${{ github.ref_name }}/ --delete
        aws cloudfront create-invalidation --distribution-id ${{ secrets.CART_CLOUDFRONT_ID }} --paths "/*"
      env:
        AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
        AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
```

#### Checkout Pipeline

**File:** `.github/workflows/checkout.yml`

```yaml
name: Checkout CI/CD

on:
  push:
    paths:
      - 'apps/checkout/**'
      - 'packages/shared/**'
  pull_request:
    paths:
      - 'apps/checkout/**'
      - 'packages/shared/**'

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - name: Checkout code
      uses: actions/checkout@v3
      
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'pnpm'
        
    - name: Install pnpm
      run: npm install -g pnpm
      
    - name: Install dependencies
      run: pnpm install
      
    - name: Build shared package
      run: pnpm run build:shared
      
    - name: Build checkout
      run: |
        cd apps/checkout
        pnpm run build
        
    - name: Run tests
      run: |
        cd apps/checkout
        pnpm run test
        
    - name: Deploy to S3/CDN
      run: |
        aws s3 sync apps/checkout/dist s3://shopsphere-checkout-${{ github.ref_name }}/ --delete
        aws cloudfront create-invalidation --distribution-id ${{ secrets.CHECKOUT_CLOUDFRONT_ID }} --paths "/*"
      env:
        AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
        AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
```

#### Container Pipeline

**File:** `.github/workflows/container.yml`

```yaml
name: Container CI/CD

on:
  push:
    paths:
      - 'apps/container/**'
      - 'packages/shared/**'
  pull_request:
    paths:
      - 'apps/container/**'
      - 'packages/shared/**'

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - name: Checkout code
      uses: actions/checkout@v3
      
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'pnpm'
        
    - name: Install pnpm
      run: npm install -g pnpm
      
    - name: Install dependencies
      run: pnpm install
      
    - name: Build shared package
      run: pnpm run build:shared
      
    - name: Update remote URLs for environment
      run: |
        cd apps/container
        # Update webpack config with environment-specific URLs
        sed -i "s|http://localhost:3001|https://catalog-${{ github.ref_name }}.shopsphere.com|g" webpack.config.js
        sed -i "s|http://localhost:3002|https://cart-${{ github.ref_name }}.shopsphere.com|g" webpack.config.js
        sed -i "s|http://localhost:3003|https://checkout-${{ github.ref_name }}.shopsphere.com|g" webpack.config.js
        
    - name: Build container
      run: |
        cd apps/container
        pnpm run build
        
    - name: Run tests
      run: |
        cd apps/container
        pnpm run test
        
    - name: Deploy to S3/CDN
      run: |
        aws s3 sync apps/container/dist s3://shopsphere-shell-${{ github.ref_name }}/ --delete
        aws cloudfront create-invalidation --distribution-id ${{ secrets.SHELL_CLOUDFRONT_ID }} --paths "/*"
      env:
        AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
        AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
```

## Environment-Specific Configuration

### 1. Environment Variables

**File:** `apps/container/.env.development`
```env
REACT_APP_PRODUCT_CATALOG_URL=http://localhost:3001/remoteEntry.js
REACT_APP_CART_URL=http://localhost:3002/remoteEntry.js
REACT_APP_CHECKOUT_URL=http://localhost:3003/remoteEntry.js
```

**File:** `apps/container/.env.staging`
```env
REACT_APP_PRODUCT_CATALOG_URL=https://staging-catalog.shopsphere.com/remoteEntry.js
REACT_APP_CART_URL=https://staging-cart.shopsphere.com/remoteEntry.js
REACT_APP_CHECKOUT_URL=https://staging-checkout.shopsphere.com/remoteEntry.js
```

**File:** `apps/container/.env.production`
```env
REACT_APP_PRODUCT_CATALOG_URL=https://catalog.shopsphere.com/remoteEntry.js
REACT_APP_CART_URL=https://cart.shopsphere.com/remoteEntry.js
REACT_APP_CHECKOUT_URL=https://checkout.shopsphere.com/remoteEntry.js
```

### 2. Dynamic Webpack Configuration

**File:** `apps/container/webpack.config.js`

```javascript
const ModuleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');

// Environment-specific remote URLs
const getRemoteUrls = () => {
  const env = process.env.NODE_ENV || 'development';
  
  const urls = {
    development: {
      productCatalog: 'http://localhost:3001/remoteEntry.js',
      cart: 'http://localhost:3002/remoteEntry.js',
      checkout: 'http://localhost:3003/remoteEntry.js',
    },
    staging: {
      productCatalog: 'https://staging-catalog.shopsphere.com/remoteEntry.js',
      cart: 'https://staging-cart.shopsphere.com/remoteEntry.js',
      checkout: 'https://staging-checkout.shopsphere.com/remoteEntry.js',
    },
    production: {
      productCatalog: 'https://catalog.shopsphere.com/remoteEntry.js',
      cart: 'https://cart.shopsphere.com/remoteEntry.js',
      checkout: 'https://checkout.shopsphere.com/remoteEntry.js',
    },
  };
  
  return urls[env] || urls.development;
};

module.exports = {
  // ... other config
  plugins: [
    new ModuleFederationPlugin({
      name: 'container',
      remotes: {
        productCatalog: `productCatalog@${getRemoteUrls().productCatalog}`,
        cart: `cart@${getRemoteUrls().cart}`,
        checkout: `checkout@${getRemoteUrls().checkout}`,
      },
      // ... shared dependencies
    }),
    // ... other plugins
  ],
};
```

## Deployment Strategies

### 1. Blue-Green Deployment

```yaml
# Blue-Green deployment for zero downtime
- name: Deploy to Blue Environment
  run: |
    aws s3 sync dist s3://shopsphere-cart-blue/ --delete
    
- name: Health Check Blue Environment
  run: |
    curl -f https://cart-blue.shopsphere.com/remoteEntry.js
    
- name: Switch Traffic to Blue
  run: |
    aws route53 change-resource-record-sets --hosted-zone-id ${{ secrets.HOSTED_ZONE_ID }} \
      --change-batch file://blue-green-switch.json
    
- name: Cleanup Green Environment
  run: |
    aws s3 rm s3://shopsphere-cart-green/ --recursive
```

### 2. Canary Deployment

```yaml
# Canary deployment for gradual rollout
- name: Deploy Canary Version
  run: |
    aws s3 sync dist s3://shopsphere-cart-canary/ --delete
    
- name: Route 10% Traffic to Canary
  run: |
    aws route53 change-resource-record-sets --hosted-zone-id ${{ secrets.HOSTED_ZONE_ID }} \
      --change-batch file://canary-10-percent.json
    
- name: Monitor Canary Metrics
  run: |
    # Monitor error rates, performance metrics
    ./scripts/monitor-canary.sh
    
- name: Full Rollout if Successful
  run: |
    aws route53 change-resource-record-sets --hosted-zone-id ${{ secrets.HOSTED_ZONE_ID }} \
      --change-batch file://canary-100-percent.json
```

### 3. Feature Flags for Gradual Rollout

**File:** `apps/container/src/config/remotes.ts`

```typescript
interface RemoteConfig {
  url: string;
  version: string;
  enabled: boolean;
}

interface RemotesConfig {
  productCatalog: RemoteConfig;
  cart: RemoteConfig;
  checkout: RemoteConfig;
}

// Feature flag controlled remote loading
export const getRemotesConfig = async (): Promise<RemotesConfig> => {
  const featureFlags = await fetch('/api/feature-flags').then(r => r.json());
  
  return {
    productCatalog: {
      url: featureFlags.newCatalog 
        ? 'https://catalog-v2.shopsphere.com/remoteEntry.js'
        : 'https://catalog.shopsphere.com/remoteEntry.js',
      version: featureFlags.newCatalog ? 'v2.0.0' : 'v1.0.0',
      enabled: true,
    },
    cart: {
      url: featureFlags.newCart
        ? 'https://cart-v2.shopsphere.com/remoteEntry.js'
        : 'https://cart.shopsphere.com/remoteEntry.js',
      version: featureFlags.newCart ? 'v2.0.0' : 'v1.0.0',
      enabled: true,
    },
    checkout: {
      url: 'https://checkout.shopsphere.com/remoteEntry.js',
      version: 'v1.0.0',
      enabled: !featureFlags.maintenanceMode,
    },
  };
};
```

## Monitoring and Rollback

### 1. Health Checks

**File:** `scripts/health-check.sh`

```bash
#!/bin/bash

# Health check for all micro-frontends
check_service() {
  local service_name=$1
  local url=$2
  
  echo "Checking $service_name..."
  
  if curl -f -s "$url" > /dev/null; then
    echo "✅ $service_name is healthy"
    return 0
  else
    echo "❌ $service_name is unhealthy"
    return 1
  fi
}

# Check all services
check_service "Product Catalog" "https://catalog.shopsphere.com/remoteEntry.js"
check_service "Cart" "https://cart.shopsphere.com/remoteEntry.js"
check_service "Checkout" "https://checkout.shopsphere.com/remoteEntry.js"
check_service "Container" "https://app.shopsphere.com/"

echo "Health check completed"
```

### 2. Automated Rollback

```yaml
- name: Monitor Deployment
  run: |
    # Monitor error rates for 5 minutes
    ./scripts/monitor-deployment.sh 300
    
- name: Rollback on Failure
  if: failure()
  run: |
    echo "Deployment failed, rolling back..."
    aws s3 sync s3://shopsphere-cart-backup/ s3://shopsphere-cart-prod/ --delete
    aws cloudfront create-invalidation --distribution-id ${{ secrets.CART_CLOUDFRONT_ID }} --paths "/*"
```

## Benefits of This Strategy

### 1. **Independent Deployability**
- Teams can deploy changes without coordinating with other teams
- Faster deployment cycles and reduced deployment risk
- No single point of failure in deployment process

### 2. **Zero Downtime Deployments**
- Blue-green deployments ensure no service interruption
- Canary deployments allow gradual rollout with monitoring
- Instant rollback capability if issues are detected

### 3. **Scalable Team Structure**
- Each team owns their micro-frontend end-to-end
- Clear boundaries and responsibilities
- Independent testing and quality assurance

### 4. **Technology Flexibility**
- Each micro-frontend can use different build tools
- Independent dependency management
- Gradual technology migration possible

### 5. **Performance Optimization**
- CDN distribution for global performance
- Independent caching strategies per micro-frontend
- Optimized bundle sizes through code splitting

## Implementation Checklist

- [ ] Set up individual CI/CD pipelines for each micro-frontend
- [ ] Configure environment-specific remote URLs
- [ ] Implement health checks and monitoring
- [ ] Set up CDN distribution (CloudFront/CloudFlare)
- [ ] Configure automated rollback procedures
- [ ] Implement feature flags for gradual rollouts
- [ ] Set up monitoring and alerting
- [ ] Document deployment procedures for teams
- [ ] Test disaster recovery procedures
- [ ] Train teams on independent deployment processes

This deployment strategy transforms your micro-frontend architecture into a truly scalable, maintainable, and resilient system where teams can move fast without breaking things!
