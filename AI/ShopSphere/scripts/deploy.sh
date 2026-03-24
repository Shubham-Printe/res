#!/bin/bash

# Deployment Script for ShopSphere Micro-Frontends
# Usage: ./scripts/deploy.sh [app] [environment]
# Example: ./scripts/deploy.sh cart production

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
APP=${1:-all}
ENVIRONMENT=${2:-development}

# Validate inputs
if [[ ! "$APP" =~ ^(product-catalog|cart|checkout|container|all)$ ]]; then
  echo -e "${RED}❌ Invalid app: $APP${NC}"
  echo "Valid apps: product-catalog, cart, checkout, container, all"
  exit 1
fi

if [[ ! "$ENVIRONMENT" =~ ^(development|staging|production)$ ]]; then
  echo -e "${RED}❌ Invalid environment: $ENVIRONMENT${NC}"
  echo "Valid environments: development, staging, production"
  exit 1
fi

echo -e "${BLUE}🚀 ShopSphere Deployment${NC}"
echo "========================"
echo "App: $APP"
echo "Environment: $ENVIRONMENT"
echo ""

# Function to deploy a single app
deploy_app() {
  local app_name=$1
  local app_path="apps/$app_name"
  
  if [ ! -d "$app_path" ]; then
    echo -e "${RED}❌ App directory not found: $app_path${NC}"
    return 1
  fi
  
  echo -e "${YELLOW}📦 Deploying $app_name...${NC}"
  
  # Build the app
  echo "Building $app_name..."
  cd "$app_path"
  
  # Set environment variables based on environment
  export NODE_ENV=$ENVIRONMENT
  export REACT_APP_ENV=$ENVIRONMENT
  
  # Build
  if ! pnpm run build; then
    echo -e "${RED}❌ Build failed for $app_name${NC}"
    cd - > /dev/null
    return 1
  fi
  
  # Deployment logic would go here
  # For now, just simulate deployment
  echo -e "${GREEN}✅ $app_name built successfully${NC}"
  
  cd - > /dev/null
  return 0
}

# Function to run health checks
run_health_checks() {
  echo -e "${YELLOW}🏥 Running health checks...${NC}"
  
  if ./scripts/health-check.sh "$ENVIRONMENT"; then
    echo -e "${GREEN}✅ Health checks passed${NC}"
    return 0
  else
    echo -e "${RED}❌ Health checks failed${NC}"
    return 1
  fi
}

# Pre-deployment checks
echo -e "${YELLOW}🔍 Pre-deployment checks...${NC}"

# Check if pnpm is installed
if ! command -v pnpm &> /dev/null; then
  echo -e "${RED}❌ pnpm is not installed${NC}"
  exit 1
fi

# Install dependencies
echo "Installing dependencies..."
if ! pnpm install; then
  echo -e "${RED}❌ Failed to install dependencies${NC}"
  exit 1
fi

# Build shared package
echo "Building shared package..."
if ! pnpm run build:shared; then
  echo -e "${RED}❌ Failed to build shared package${NC}"
  exit 1
fi

echo -e "${GREEN}✅ Pre-deployment checks passed${NC}"
echo ""

# Deploy apps
if [ "$APP" = "all" ]; then
  echo -e "${YELLOW}📦 Deploying all micro-frontends...${NC}"
  
  # Deploy in dependency order
  APPS=("product-catalog" "cart" "checkout" "container")
  
  for app in "${APPS[@]}"; do
    if ! deploy_app "$app"; then
      echo -e "${RED}❌ Deployment failed for $app${NC}"
      exit 1
    fi
    echo ""
  done
else
  if ! deploy_app "$APP"; then
    echo -e "${RED}❌ Deployment failed for $APP${NC}"
    exit 1
  fi
fi

echo ""
echo -e "${GREEN}🎉 Deployment completed successfully!${NC}"

# Post-deployment health checks (only for production)
if [ "$ENVIRONMENT" = "production" ]; then
  echo ""
  echo -e "${YELLOW}🏥 Post-deployment health checks...${NC}"
  
  # Wait a bit for services to start
  sleep 10
  
  if run_health_checks; then
    echo -e "${GREEN}✅ All services are healthy${NC}"
  else
    echo -e "${RED}❌ Some services are unhealthy${NC}"
    echo -e "${YELLOW}⚠️  Consider rolling back the deployment${NC}"
    exit 1
  fi
fi

echo ""
echo -e "${GREEN}🚀 Deployment Summary${NC}"
echo "===================="
echo "App: $APP"
echo "Environment: $ENVIRONMENT"
echo "Status: Success"
echo "Timestamp: $(date)"
echo ""

# Environment-specific URLs
case $ENVIRONMENT in
  development)
    echo "🔗 Development URLs:"
    echo "   Container: http://localhost:3000"
    echo "   Product Catalog: http://localhost:3001"
    echo "   Cart: http://localhost:3002"
    echo "   Checkout: http://localhost:3003"
    ;;
  staging)
    echo "🔗 Staging URLs:"
    echo "   Container: https://staging-app.shopsphere.com"
    echo "   Product Catalog: https://staging-catalog.shopsphere.com"
    echo "   Cart: https://staging-cart.shopsphere.com"
    echo "   Checkout: https://staging-checkout.shopsphere.com"
    ;;
  production)
    echo "🔗 Production URLs:"
    echo "   Container: https://app.shopsphere.com"
    echo "   Product Catalog: https://catalog.shopsphere.com"
    echo "   Cart: https://cart.shopsphere.com"
    echo "   Checkout: https://checkout.shopsphere.com"
    ;;
esac

echo ""
echo -e "${GREEN}✅ Deployment completed successfully!${NC}"
