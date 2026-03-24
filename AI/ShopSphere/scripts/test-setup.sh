#!/bin/bash

echo "🧪 Testing ShopSphere Setup..."
echo "================================"

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print status
print_status() {
    if [ $1 -eq 0 ]; then
        echo -e "${GREEN}✅ $2${NC}"
    else
        echo -e "${RED}❌ $2${NC}"
    fi
}

# Test 1: Check if all dependencies are installed
echo -e "${YELLOW}📦 Checking dependencies...${NC}"
pnpm list --depth=0 > /dev/null 2>&1
print_status $? "Dependencies installed"

# Test 2: Build shared package
echo -e "${YELLOW}🔧 Building shared package...${NC}"
pnpm build:shared > /dev/null 2>&1
print_status $? "Shared package builds successfully"

# Test 3: Type checking
echo -e "${YELLOW}📝 Type checking all packages...${NC}"
pnpm type-check > /dev/null 2>&1
print_status $? "TypeScript type checking passes"

# Test 4: Build all packages
echo -e "${YELLOW}🏗️  Building all packages...${NC}"
pnpm build > /dev/null 2>&1
print_status $? "All packages build successfully"

# Test 5: Check if remoteEntry.js files are generated
echo -e "${YELLOW}🔗 Checking Module Federation entries...${NC}"
if [ -f "apps/product-catalog/dist/remoteEntry.js" ] && 
   [ -f "apps/cart/dist/remoteEntry.js" ] && 
   [ -f "apps/checkout/dist/remoteEntry.js" ]; then
    print_status 0 "Module Federation entries generated"
else
    print_status 1 "Module Federation entries missing"
fi

# Test 6: Check project structure
echo -e "${YELLOW}📁 Verifying project structure...${NC}"
if [ -d "apps/container" ] && 
   [ -d "apps/product-catalog" ] && 
   [ -d "apps/cart" ] && 
   [ -d "apps/checkout" ] && 
   [ -d "packages/shared" ]; then
    print_status 0 "Project structure is correct"
else
    print_status 1 "Project structure is incorrect"
fi

echo ""
echo "🎉 Setup test completed!"
echo ""
echo "To start the development environment:"
echo "  pnpm dev"
echo ""
echo "Individual apps will be available at:"
echo "  Container (Main):    http://localhost:3000"
echo "  Product Catalog:     http://localhost:3001"
echo "  Cart:               http://localhost:3002"
echo "  Checkout:           http://localhost:3003"
