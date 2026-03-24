#!/bin/bash

# ShopSphere Development Environment
echo "🚀 Starting ShopSphere Development Environment..."
echo "📦 Container App: http://localhost:7006"
echo "🛍️  Product Catalog: http://localhost:7001"
echo "🛒 Cart: http://localhost:7002"
echo "💳 Checkout: http://localhost:7003"
echo "🔐 Authentication: http://localhost:7004"
echo "👤 Profile: http://localhost:7005"
echo "📋 Orders: http://localhost:7007"
echo ""

# Array to store background process IDs
declare -a PIDS=()

# Function to check if port is available
check_port() {
    local port=$1
    if lsof -ti:$port >/dev/null 2>&1; then
        echo "⚠️  Port $port is already in use. Attempting to free it..."
        lsof -ti:$port | xargs kill -9 2>/dev/null || true
        sleep 3
        # Double check and force kill if still occupied
        if lsof -ti:$port >/dev/null 2>&1; then
            echo "🔄 Force killing processes on port $port..."
            lsof -ti:$port | xargs kill -9 2>/dev/null || true
            sleep 2
        fi
    fi
}

# Function to start a service in background and track its PID
start_service() {
    local service_name=$1
    local service_path=$2
    local port=$3
    
    # Check if port is available
    check_port $port
    
    echo "🚀 Starting $service_name..."
    (cd "$service_path" && pnpm dev > "/tmp/${service_name}.log" 2>&1) &
    local pid=$!
    PIDS+=($pid)
    echo "✅ $service_name started (PID: $pid) on port $port"
    
    # Give the service a moment to start
    sleep 2
}

# Function to cleanup all background processes
cleanup() {
    echo ""
    echo "🛑 Shutting down all services..."
    
    # Kill all tracked processes
    for pid in "${PIDS[@]}"; do
        if kill -0 "$pid" 2>/dev/null; then
            echo "🔄 Stopping process $pid..."
            kill -TERM "$pid" 2>/dev/null
            # Wait a bit for graceful shutdown
            sleep 2
            # Force kill if still running
            if kill -0 "$pid" 2>/dev/null; then
                kill -KILL "$pid" 2>/dev/null
            fi
        fi
    done
    
    # Kill any remaining webpack processes
    pkill -f "webpack serve" 2>/dev/null || true
    
    echo "✅ All services stopped"
    exit 0
}

# Set up signal handlers
trap cleanup SIGINT SIGTERM EXIT

# Clean up any existing processes on our ports
echo "🧹 Cleaning up any existing processes on ports 7001-7007..."
for port in 7001 7002 7003 7004 7005 7006 7007; do
    check_port $port
done

# Start micro-frontends in background
start_service "Product Catalog" "apps/product-catalog" "7001"
start_service "Cart" "apps/cart" "7002"
start_service "Checkout" "apps/checkout" "7003"
start_service "Authentication" "apps/auth" "7004"
start_service "Profile" "apps/profile" "7005"
start_service "Orders" "apps/orders" "7007"

# Wait for micro-frontends to initialize
echo ""
echo "⏳ Waiting for micro-frontends to initialize..."
sleep 8

# Check if services are running
echo "🔍 Checking service status..."
for i in "${!PIDS[@]}"; do
    pid=${PIDS[$i]}
    if [ -n "$pid" ] && kill -0 "$pid" 2>/dev/null; then
        echo "✅ Service $((i+1)) is running (PID: $pid)"
    else
        echo "❌ Service $((i+1)) failed to start (PID: $pid)"
    fi
done

echo ""
echo "🚀 Starting Container App..."

# Check if port 7006 is available for container app
check_port 7006

echo "📱 Access the application at: http://localhost:7006"
echo ""

# Start container app (this will be the main process)
cd apps/container && pnpm dev