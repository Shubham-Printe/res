#!/bin/bash

# ShopSphere Port Cleanup Script
# This script forcefully cleans up all ports and processes used by ShopSphere

echo "🧹 ShopSphere Port Cleanup Script"
echo "================================="

# Function to kill processes on specific ports
cleanup_port() {
    local port=$1
    echo "🔍 Checking port $port..."
    
    if lsof -i :$port >/dev/null 2>&1; then
        echo "⚠️  Port $port is in use, killing processes..."
        lsof -ti:$port | xargs kill -9 2>/dev/null || true
        sleep 1
        
        # Double-check
        if lsof -i :$port >/dev/null 2>&1; then
            echo "🔥 Force killing processes on port $port..."
            lsof -ti:$port | xargs kill -9 2>/dev/null || true
        fi
    else
        echo "✅ Port $port is free"
    fi
}

# Clean up all ShopSphere ports
echo "🎯 Cleaning up ShopSphere ports..."
for port in 7006 7001 7002 7003 7004 7005; do
    cleanup_port $port
done

# Kill all webpack processes
echo "🔧 Killing webpack processes..."
pkill -f "webpack serve" 2>/dev/null || true
pkill -f "webpack" 2>/dev/null || true

# Kill all pnpm processes
echo "📦 Killing pnpm processes..."
pkill -f "pnpm dev" 2>/dev/null || true
pkill -f "pnpm" 2>/dev/null || true

# Kill any node processes related to ShopSphere
echo "🟢 Killing ShopSphere node processes..."
pkill -f "ShopSphere" 2>/dev/null || true

# Wait for processes to terminate
echo "⏳ Waiting for processes to terminate..."
sleep 3

# Final verification
echo "🔍 Final verification..."
for port in 7006 7001 7002 7003 7004 7005; do
    if lsof -i :$port >/dev/null 2>&1; then
        echo "❌ Port $port is still in use!"
    else
        echo "✅ Port $port is free"
    fi
done

echo "🎉 Cleanup complete! All ports should be free now."
