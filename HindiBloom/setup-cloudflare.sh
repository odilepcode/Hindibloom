#!/bin/bash

# HindiBloom - Cloudflare Setup Script
# This script helps you set up HindiBloom for deployment on Cloudflare Pages

set -e

echo "🚀 HindiBloom - Cloudflare Setup"
echo "=================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    echo "   Download from: https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js $(node --version) detected"

# Check if Wrangler is installed
if ! command -v wrangler &> /dev/null; then
    echo ""
    echo "📦 Installing Wrangler CLI..."
    npm install -g @cloudflare/wrangler
fi

echo "✓ Wrangler $(wrangler --version) detected"
echo ""

# Install dependencies
echo "📦 Installing npm dependencies..."
npm install
npm run prisma:generate

echo ""
echo "✓ Installation complete!"
echo ""

# Check for .env.local
if [ ! -f ".env.local" ]; then
    echo "⚠️  .env.local not found. Creating template..."
    cat > .env.local << 'EOF'
# Cloudflare D1 (SQLite)
DATABASE_URL="file:./prisma/dev.db"

# Generate with: openssl rand -base64 32
NEXTAUTH_SECRET=""

# For local development
NEXTAUTH_URL="http://localhost:3000"
EOF
    echo "✓ Created .env.local template"
    echo "  → Edit .env.local and set NEXTAUTH_SECRET"
fi

echo ""
echo "📚 Next steps:"
echo "=============="
echo ""
echo "1. Edit .env.local and generate NEXTAUTH_SECRET:"
echo "   openssl rand -base64 32"
echo ""
echo "2. Initialize the database:"
echo "   npm run prisma:migrate"
echo "   npm run prisma:seed"
echo ""
echo "3. Start development server:"
echo "   npm run dev"
echo ""
echo "4. For Cloudflare deployment, see:"
echo "   CLOUDFLARE_DEPLOYMENT.md"
echo ""
echo "Happy learning! 🎉"
