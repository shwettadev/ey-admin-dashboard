#!/bin/bash

# Admin Dashboard - Setup Verification Script
# Run this to verify everything is set up correctly

echo "🔍 Admin Dashboard Setup Verification"
echo "======================================"
echo ""

# Check Node.js
echo "✓ Checking Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "  Node version: $NODE_VERSION"
else
    echo "  ❌ Node.js not found"
    exit 1
fi

# Check npm
echo "✓ Checking npm..."
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo "  npm version: $NPM_VERSION"
else
    echo "  ❌ npm not found"
    exit 1
fi

# Check if node_modules exists
echo "✓ Checking dependencies..."
if [ -d "node_modules" ]; then
    echo "  node_modules directory found ✓"
else
    echo "  ❌ node_modules not found, running npm install..."
    npm install
fi

# Check key files
echo "✓ Checking project structure..."
FILES_TO_CHECK=(
    "src/components/common/Header.jsx"
    "src/components/common/Sidebar.jsx"
    "src/components/common/Footer.jsx"
    "src/components/common/TransactionCard.jsx"
    "src/components/common/MeetingScheduleCard.jsx"
    "src/components/common/TeamMembersCard.jsx"
    "src/layout/Layout.jsx"
    "src/pages/HomePage.jsx"
    "package.json"
    "vite.config.js"
    "tailwind.config.js"
)

MISSING_FILES=0
for file in "${FILES_TO_CHECK[@]}"; do
    if [ -f "$file" ]; then
        echo "  ✓ $file"
    else
        echo "  ❌ $file (MISSING)"
        MISSING_FILES=$((MISSING_FILES + 1))
    fi
done

echo ""
if [ $MISSING_FILES -eq 0 ]; then
    echo "✅ All checks passed! Ready to start development"
    echo ""
    echo "Run 'npm run dev' to start the development server"
    echo "App will be available at http://localhost:5173"
else
    echo "⚠️  Found $MISSING_FILES missing files"
    echo "Please check the project structure"
fi
