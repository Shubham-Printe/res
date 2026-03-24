#!/bin/bash

echo "🔐 Testing Authentication Credentials"
echo "===================================="

# Test if auth service is running
echo ""
echo "📊 Checking Auth Service Status:"
if curl -s -o /dev/null -w "%{http_code}" http://localhost:3004 | grep -q "200"; then
    echo "✅ Auth Service: Running"
else
    echo "❌ Auth Service: Not running"
    echo "Please start the auth service first: cd apps/auth && pnpm dev:micro"
    exit 1
fi

# Test if container app is running
echo ""
echo "📊 Checking Container App Status:"
if curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 | grep -q "200"; then
    echo "✅ Container App: Running"
else
    echo "❌ Container App: Not running"
    echo "Please start the container app first: cd apps/container && pnpm dev"
    exit 1
fi

echo ""
echo "🎯 Available Test Credentials:"
echo ""
echo "👑 Admin User:"
echo "   Email:    admin@shopsphere.com"
echo "   Password: admin123"
echo "   Role:     Admin"
echo ""
echo "👤 Regular Users:"
echo "   Email:    user@shopsphere.com"
echo "   Password: user123"
echo "   Role:     User"
echo ""
echo "   Email:    demo@shopsphere.com"
echo "   Password: demo123"
echo "   Role:     User"
echo ""
echo "   Email:    test@shopsphere.com"
echo "   Password: test123"
echo "   Role:     User"
echo ""
echo "🚀 Quick Test Links:"
echo "   Login:     http://localhost:3000/login"
echo "   Profile:   http://localhost:3000/profile"
echo "   Edit:      http://localhost:3000/profile/edit"
echo "   Settings:  http://localhost:3000/profile/settings"
echo ""
echo "📝 Registration Testing:"
echo "   • Any email works for registration"
echo "   • Password must be at least 6 characters"
echo "   • Auto-login after successful registration"
echo ""
echo "🎉 Ready to test! Open http://localhost:3000/login in your browser"

