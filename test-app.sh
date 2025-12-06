#!/bin/bash
# Quick testing script for Better-Auth app

echo "🧪 Better-Auth Testing Script"
echo "============================"
echo ""

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo "❌ .env.local not found!"
    echo "   Please create .env.local with required variables"
    exit 1
fi

echo "✅ .env.local found"

# Check required env vars
echo ""
echo "Checking environment variables..."
REQUIRED_VARS=("DATABASE_URL" "GOOGLE_CLIENT_ID" "GOOGLE_CLIENT_SECRET" "BETTER_AUTH_SECRET")
MISSING=0

for var in "${REQUIRED_VARS[@]}"; do
    if grep -q "^${var}=" .env.local; then
        echo "  ✅ $var"
    else
        echo "  ❌ $var (missing)"
        MISSING=1
    fi
done

if [ $MISSING -eq 1 ]; then
    echo ""
    echo "⚠️  Some environment variables are missing!"
    echo "   Please check .env.local"
    exit 1
fi

echo ""
echo "✅ All required environment variables present"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

echo ""
echo "🚀 Ready to start!"
echo ""
echo "Next steps:"
echo "1. Start dev server:  npm run dev"
echo "2. Open browser:      http://localhost:3000/login"
echo "3. Test sign-up/sign-in flows"
echo ""
echo "For detailed guide, see: USAGE_GUIDE.md"
