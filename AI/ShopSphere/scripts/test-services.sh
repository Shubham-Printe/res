#!/bin/bash

echo "🧪 Testing ShopSphere Services..."
echo ""

# Test function
test_service() {
    local name=$1
    local url=$2
    local expected_title=$3
    
    echo -n "Testing $name... "
    response=$(curl -s "$url" 2>/dev/null)
    if echo "$response" | grep -q "$expected_title"; then
        echo "✅ OK"
        return 0
    else
        echo "❌ FAILED"
        return 1
    fi
}

# Test all services
test_service "Container App" "http://localhost:3000" "ShopSphere"
test_service "Product Catalog" "http://localhost:3001" "ShopSphere"
test_service "Cart" "http://localhost:3002" "ShopSphere"
test_service "Checkout" "http://localhost:3003" "ShopSphere"
test_service "Authentication" "http://localhost:3004" "ShopSphere Auth"

echo ""
echo "🎯 Testing Authentication Routes..."
test_service "Login Route" "http://localhost:3000/login" "ShopSphere"
test_service "Profile Route" "http://localhost:3000/profile" "ShopSphere"

echo ""
echo "✅ All services tested!"
