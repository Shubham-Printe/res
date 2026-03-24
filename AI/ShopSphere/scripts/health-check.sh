#!/bin/bash

# Health Check Script for ShopSphere Micro-Frontends
# Usage: ./scripts/health-check.sh [environment]
# Example: ./scripts/health-check.sh production

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Environment configuration
ENVIRONMENT=${1:-development}

case $ENVIRONMENT in
  development)
    CATALOG_URL="http://localhost:3001"
    CART_URL="http://localhost:3002"
    CHECKOUT_URL="http://localhost:3003"
    CONTAINER_URL="http://localhost:3000"
    ;;
  staging)
    CATALOG_URL="https://staging-catalog.shopsphere.com"
    CART_URL="https://staging-cart.shopsphere.com"
    CHECKOUT_URL="https://staging-checkout.shopsphere.com"
    CONTAINER_URL="https://staging-app.shopsphere.com"
    ;;
  production)
    CATALOG_URL="https://catalog.shopsphere.com"
    CART_URL="https://cart.shopsphere.com"
    CHECKOUT_URL="https://checkout.shopsphere.com"
    CONTAINER_URL="https://app.shopsphere.com"
    ;;
  *)
    echo -e "${RED}❌ Invalid environment: $ENVIRONMENT${NC}"
    echo "Valid environments: development, staging, production"
    exit 1
    ;;
esac

echo -e "${BLUE}🏥 ShopSphere Health Check - $ENVIRONMENT Environment${NC}"
echo "=================================================="
echo ""

# Function to check service health
check_service() {
  local service_name=$1
  local url=$2
  local endpoint=$3
  local expected_status=${4:-200}
  
  echo -n "Checking $service_name... "
  
  # Check if URL is reachable
  if curl -f -s -o /dev/null -w "%{http_code}" --max-time 10 "$url$endpoint" | grep -q "$expected_status"; then
    echo -e "${GREEN}✅ Healthy${NC}"
    return 0
  else
    echo -e "${RED}❌ Unhealthy${NC}"
    return 1
  fi
}

# Function to check remote entry
check_remote_entry() {
  local service_name=$1
  local url=$2
  
  echo -n "Checking $service_name Remote Entry... "
  
  # Check if remoteEntry.js is accessible and contains expected content
  if curl -f -s --max-time 10 "$url/remoteEntry.js" | grep -q "webpack"; then
    echo -e "${GREEN}✅ Available${NC}"
    return 0
  else
    echo -e "${RED}❌ Unavailable${NC}"
    return 1
  fi
}

# Function to check response time
check_response_time() {
  local service_name=$1
  local url=$2
  
  echo -n "Response time for $service_name... "
  
  local response_time=$(curl -o /dev/null -s -w "%{time_total}" --max-time 10 "$url" || echo "timeout")
  
  if [ "$response_time" = "timeout" ]; then
    echo -e "${RED}❌ Timeout${NC}"
    return 1
  else
    local time_ms=$(echo "$response_time * 1000" | bc)
    if (( $(echo "$response_time < 2.0" | bc -l) )); then
      echo -e "${GREEN}✅ ${time_ms}ms${NC}"
    elif (( $(echo "$response_time < 5.0" | bc -l) )); then
      echo -e "${YELLOW}⚠️  ${time_ms}ms (slow)${NC}"
    else
      echo -e "${RED}❌ ${time_ms}ms (very slow)${NC}"
      return 1
    fi
  fi
  
  return 0
}

# Health check results
FAILED_CHECKS=0

echo -e "${YELLOW}📦 Micro-Frontend Services${NC}"
echo "----------------------------"

# Check Product Catalog
if ! check_service "Product Catalog" "$CATALOG_URL" "/"; then
  ((FAILED_CHECKS++))
fi

if ! check_remote_entry "Product Catalog" "$CATALOG_URL"; then
  ((FAILED_CHECKS++))
fi

if ! check_response_time "Product Catalog" "$CATALOG_URL"; then
  ((FAILED_CHECKS++))
fi

echo ""

# Check Cart
if ! check_service "Cart" "$CART_URL" "/"; then
  ((FAILED_CHECKS++))
fi

if ! check_remote_entry "Cart" "$CART_URL"; then
  ((FAILED_CHECKS++))
fi

if ! check_response_time "Cart" "$CART_URL"; then
  ((FAILED_CHECKS++))
fi

echo ""

# Check Checkout
if ! check_service "Checkout" "$CHECKOUT_URL" "/"; then
  ((FAILED_CHECKS++))
fi

if ! check_remote_entry "Checkout" "$CHECKOUT_URL"; then
  ((FAILED_CHECKS++))
fi

if ! check_response_time "Checkout" "$CHECKOUT_URL"; then
  ((FAILED_CHECKS++))
fi

echo ""

echo -e "${YELLOW}🏠 Container Application${NC}"
echo "-------------------------"

# Check Container
if ! check_service "Container" "$CONTAINER_URL" "/"; then
  ((FAILED_CHECKS++))
fi

if ! check_response_time "Container" "$CONTAINER_URL"; then
  ((FAILED_CHECKS++))
fi

echo ""

# Summary
echo "=================================================="
if [ $FAILED_CHECKS -eq 0 ]; then
  echo -e "${GREEN}🎉 All health checks passed!${NC}"
  echo -e "${GREEN}✅ ShopSphere is healthy in $ENVIRONMENT environment${NC}"
  exit 0
else
  echo -e "${RED}❌ $FAILED_CHECKS health check(s) failed${NC}"
  echo -e "${RED}🚨 ShopSphere has issues in $ENVIRONMENT environment${NC}"
  exit 1
fi
