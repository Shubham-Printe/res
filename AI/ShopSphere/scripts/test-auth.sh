#!/bin/bash

echo "🔐 Testing Authentication System..."
echo ""

# Test function
test_auth_endpoint() {
    local name=$1
    local url=$2
    
    echo -n "Testing $name... "
    response=$(curl -s "$url" 2>/dev/null)
    if echo "$response" | grep -q "ShopSphere"; then
        echo "✅ OK"
        return 0
    else
        echo "❌ FAILED"
        return 1
    fi
}

# Test auth service directly
echo "🧪 Testing Auth Service Directly:"
test_auth_endpoint "Auth Service" "http://localhost:3004"

# Test container app auth routes
echo ""
echo "🧪 Testing Container App Auth Routes:"
test_auth_endpoint "Login Route" "http://localhost:3000/login"
test_auth_endpoint "Profile Route" "http://localhost:3000/profile"

# Test auth service remote entry
echo ""
echo "🧪 Testing Auth Service Module Federation:"
echo -n "Testing AuthPage module... "
if curl -s "http://localhost:3004/remoteEntry.js" | grep -q "AuthPage"; then
    echo "✅ OK"
else
    echo "❌ FAILED"
fi

echo ""
echo "✅ Authentication system test complete!"
echo ""
echo "🎯 To test manually:"
echo "1. Open http://localhost:3000/login in your browser"
echo "2. Try the demo credentials:"
echo "   - Admin: admin@shopsphere.com / admin123"
echo "   - User: user@shopsphere.com / user123"
echo "3. Check http://localhost:3000/profile for user profile"
