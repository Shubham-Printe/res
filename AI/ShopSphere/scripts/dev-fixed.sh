#!/bin/bash

# Fixed Development script with proper startup sequence
echo "🚀 Starting ShopSphere Development Environment..."
echo "📦 Container App: http://localhost:7006"
echo "🛍️  Product Catalog: http://localhost:7001"
echo "🛒 Cart: http://localhost:7002"
echo "💳 Checkout: http://localhost:7003"
echo "🔐 Authentication: http://localhost:7004"
echo "👤 Profile: http://localhost:7005"
echo "📋 Orders: http://localhost:7007"
echo ""

# Function to kill all background processes on exit
cleanup() {
    echo "🛑 Shutting down all services..."
    
    # Kill webpack processes
    pkill -f "webpack serve" 2>/dev/null || true
    pkill -f "webpack" 2>/dev/null || true
    
    # Kill pnpm processes
    pkill -f "pnpm dev" 2>/dev/null || true
    pkill -f "pnpm" 2>/dev/null || true
    
    # Kill node processes related to our project
    pkill -f "ShopSphere" 2>/dev/null || true
    
    # Force kill any processes on our ports
    for port in 7006 7001 7002 7003 7004 7005 7007; do
        lsof -ti:$port | xargs kill -9 2>/dev/null || true
    done
    
    # Wait a moment for processes to die
    sleep 2
    
    echo "✅ All services stopped and ports released"
    exit
}

# Set up trap to cleanup on script exit
trap cleanup SIGINT SIGTERM EXIT

# Kill any existing processes on our ports
echo "🧹 Cleaning up existing processes..."

# Kill all webpack and pnpm processes first
pkill -f "webpack serve" 2>/dev/null || true
pkill -f "webpack" 2>/dev/null || true
pkill -f "pnpm dev" 2>/dev/null || true
pkill -f "pnpm" 2>/dev/null || true

# Force kill any processes on our ports
for port in 7006 7001 7002 7003 7004 7005 7007; do
    lsof -ti:$port | xargs kill -9 2>/dev/null || true
done

# Wait for processes to fully terminate
sleep 5

# Double-check that ports are free
echo "🔍 Verifying ports are free..."
for port in 7006 7001 7002 7003 7004 7005 7007; do
    if lsof -i :$port >/dev/null 2>&1; then
        echo "⚠️  Port $port is still in use, force killing..."
        lsof -ti:$port | xargs kill -9 2>/dev/null || true
    fi
done
sleep 2

# Start micro-frontends first (in order)
echo "🚀 Starting Product Catalog..."
(cd apps/product-catalog && pnpm dev > /tmp/product-catalog.log 2>&1) &
sleep 3

echo "🚀 Starting Cart..."
(cd apps/cart && pnpm dev > /tmp/cart.log 2>&1) &
sleep 3

echo "🚀 Starting Checkout..."
(cd apps/checkout && pnpm dev > /tmp/checkout.log 2>&1) &
sleep 3

echo "🚀 Starting Authentication..."
(cd apps/auth && pnpm dev:micro > /tmp/auth.log 2>&1) &
sleep 5

# Wait for auth service to be ready
echo "⏳ Waiting for Authentication service to be ready..."
for i in {1..30}; do
    if curl -s http://localhost:7004/remoteEntry.js > /dev/null 2>&1; then
        echo "✅ Authentication service is ready"
        break
    fi
    echo "⏳ Waiting for auth service... ($i/30)"
    sleep 2
done

echo "🚀 Starting Profile..."
(cd apps/profile && pnpm dev:micro > /tmp/profile.log 2>&1) &
sleep 5

# Wait for profile service to be ready
echo "⏳ Waiting for Profile service to be ready..."
for i in {1..30}; do
    if curl -s http://localhost:7005/remoteEntry.js > /dev/null 2>&1; then
        echo "✅ Profile service is ready"
        break
    fi
    echo "⏳ Waiting for profile service... ($i/30)"
    sleep 2
done

# Start Orders service
echo "🚀 Starting Orders..."
(cd apps/orders && pnpm dev:micro > /tmp/orders.log 2>&1) &
sleep 5

# Wait for orders service to be ready
echo "⏳ Waiting for Orders service to be ready..."
for i in {1..30}; do
    if curl -s http://localhost:7007/remoteEntry.js > /dev/null 2>&1; then
        echo "✅ Orders service is ready"
        break
    fi
    echo "⏳ Waiting for orders service... ($i/30)"
    sleep 2
done

# Start container app last
echo "🚀 Starting Container App..."
echo "📱 Access the application at: http://localhost:7006"
echo ""

# Start container app (this will be the main process)
cd apps/container && pnpm dev
