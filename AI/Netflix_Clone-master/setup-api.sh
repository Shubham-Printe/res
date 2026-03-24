#!/bin/bash

echo "🎬 Netflix Clone - TMDB API Setup"
echo "================================="
echo ""

# Check if .env file exists
if [ ! -f .env ]; then
    echo "❌ .env file not found. Creating one..."
    cp .env.example .env
fi

echo "📝 Current API configuration status:"

# Check API key
if grep -q "your_tmdb_api_key_here" .env; then
    echo "   ⚠️  API key not configured"
    API_KEY_STATUS="missing"
else
    echo "   ✅ API key appears to be configured"
    API_KEY_STATUS="configured"
fi

# Check Read Access Token
if grep -q "your_read_access_token_here" .env; then
    echo "   ⚠️  Read Access Token not configured"
    TOKEN_STATUS="missing"
else
    echo "   ✅ Read Access Token appears to be configured"
    TOKEN_STATUS="configured"
fi

if [ "$API_KEY_STATUS" = "missing" ] || [ "$TOKEN_STATUS" = "missing" ]; then
    echo ""
    echo "🔑 To get your TMDB credentials:"
    echo "   1. Visit: https://www.themoviedb.org/settings/api"
    echo "   2. Sign up/Login (it's free)"
    echo "   3. Click 'Request an API key'"
    echo "   4. Choose 'Developer' option"
    echo "   5. Fill out the form"
    echo "   6. Copy both your API key AND Read Access Token"
    echo ""
    echo "📝 Then update your .env file with both:"
    echo "   REACT_APP_TMDB_API_KEY=your_api_key_here"
    echo "   REACT_APP_TMDB_READ_ACCESS_TOKEN=your_token_here"
    echo ""
    echo "🔄 After updating, restart the server:"
    echo "   npm start"
else
    echo ""
    echo "🧪 Testing API configuration..."
    API_KEY=$(grep "REACT_APP_TMDB_API_KEY=" .env | cut -d '=' -f2)
    TOKEN=$(grep "REACT_APP_TMDB_READ_ACCESS_TOKEN=" .env | cut -d '=' -f2)
    
    if curl -s -H "Authorization: Bearer $TOKEN" "https://api.themoviedb.org/3/trending/all/week?api_key=$API_KEY" | grep -q "results"; then
        echo "   ✅ API configuration is working!"
    else
        echo "   ❌ API configuration is not working. Please check your credentials."
    fi
fi

echo ""
echo "📚 For detailed instructions, see: setup-api.md"
