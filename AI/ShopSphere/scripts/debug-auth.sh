#!/bin/bash

echo "🔍 Debugging Authentication System..."
echo ""

# Check if all services are running
echo "📊 Service Status:"
for port in 3000 3001 3002 3003 3004; do
    if lsof -ti:$port >/dev/null 2>&1; then
        echo "✅ Port $port: Running"
    else
        echo "❌ Port $port: Not running"
    fi
done

echo ""
echo "🧪 Testing Auth Service Module Federation:"

# Test auth service remote entry
echo -n "Auth remoteEntry.js... "
if curl -s -o /dev/null -w "%{http_code}" http://localhost:3004/remoteEntry.js | grep -q "200"; then
    echo "✅ OK"
else
    echo "❌ FAILED"
fi

# Test if AuthPage is exposed
echo -n "AuthPage module... "
if curl -s http://localhost:3004/remoteEntry.js | grep -q "AuthPage"; then
    echo "✅ OK"
else
    echo "❌ FAILED"
fi

echo ""
echo "🧪 Testing Container App:"

# Test container app main route
echo -n "Container app... "
if curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 | grep -q "200"; then
    echo "✅ OK"
else
    echo "❌ FAILED"
fi

# Test login route
echo -n "Login route... "
if curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/login | grep -q "200"; then
    echo "✅ OK"
else
    echo "❌ FAILED"
fi

echo ""
echo "🎯 Manual Testing Instructions:"
echo "1. Open http://localhost:3000/login in your browser"
echo "2. Open browser developer tools (F12)"
echo "3. Check the Console tab for any JavaScript errors"
echo "4. Check the Network tab to see if auth/remoteEntry.js is loading"
echo "5. Look for any 'authentication service not available' messages"
