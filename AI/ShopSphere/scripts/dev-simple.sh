#!/bin/bash

# Simple Development script to start all micro-frontends
echo "🚀 Starting ShopSphere Development Environment..."
echo "📦 Container App: http://localhost:3000"
echo "🛍️  Product Catalog: http://localhost:3001"
echo "🛒 Cart: http://localhost:3002"
echo "💳 Checkout: http://localhost:3003"
echo "🔐 Authentication: http://localhost:3004"
echo ""

# Function to kill all background processes on exit
cleanup() {
    echo "🛑 Shutting down all services..."
    pkill -f "webpack serve" 2>/dev/null || true
    pkill -f "pnpm dev" 2>/dev/null || true
    exit
}

# Set up trap to cleanup on script exit
trap cleanup SIGINT SIGTERM EXIT

# Kill any existing processes on our ports
echo "🧹 Cleaning up existing processes..."
for port in 3000 3001 3002 3003 3004; do
    lsof -ti:$port | xargs kill -9 2>/dev/null || true
done
sleep 2

# Start all applications in background
echo "🚀 Starting Product Catalog..."
(cd apps/product-catalog && pnpm dev) &

echo "🚀 Starting Cart..."
(cd apps/cart && pnpm dev) &

echo "🚀 Starting Checkout..."
(cd apps/checkout && pnpm dev) &

echo "🚀 Starting Authentication..."
(cd apps/auth && pnpm dev) &

# Wait a bit for micro-frontends to start
echo "⏳ Waiting for micro-frontends to initialize..."
sleep 10

# Start container app (this will be the main process)
echo "🚀 Starting Container App..."
echo "📱 Access the application at: http://localhost:3000"
echo ""

# Start container app (this will be the main process)
cd apps/container && pnpm dev
