#!/bin/bash

# Quick Test Script for Bitcoin Chart Viewer
# This script performs basic smoke tests to verify the application is working

echo "🚀 Bitcoin Chart Viewer - Quick Test"
echo "===================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

PASSED=0
FAILED=0

# Function to print test result
print_result() {
    if [ $1 -eq 0 ]; then
        echo -e "${GREEN}✅ PASS${NC}: $2"
        ((PASSED++))
    else
        echo -e "${RED}❌ FAIL${NC}: $2"
        ((FAILED++))
    fi
}

# Test 1: Check if Node.js is installed
echo "📋 Test 1: Node.js Installation"
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "   Node.js version: $NODE_VERSION"
    print_result 0 "Node.js is installed"
else
    print_result 1 "Node.js is not installed"
fi
echo ""

# Test 2: Check if npm is installed
echo "📋 Test 2: npm Installation"
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo "   npm version: $NPM_VERSION"
    print_result 0 "npm is installed"
else
    print_result 1 "npm is not installed"
fi
echo ""

# Test 3: Check if node_modules exists
echo "📋 Test 3: Dependencies Installed"
if [ -d "node_modules" ]; then
    print_result 0 "node_modules directory exists"
else
    print_result 1 "node_modules directory not found - run 'npm install'"
fi
echo ""

# Test 4: Check if CSV data file exists
echo "📋 Test 4: CSV Data File"
if [ -f "public/data/bitFlyerFX_BTC_JPY.csv" ]; then
    FILE_SIZE=$(du -h public/data/bitFlyerFX_BTC_JPY.csv | cut -f1)
    echo "   File size: $FILE_SIZE"
    print_result 0 "CSV data file exists"
else
    print_result 1 "CSV data file not found"
fi
echo ""

# Test 5: Check if required source files exist
echo "📋 Test 5: Source Files"
REQUIRED_FILES=(
    "app/page.tsx"
    "app/layout.tsx"
    "components/BitcoinChart.tsx"
    "components/TimeframeSelector.tsx"
    "components/LoadingSpinner.tsx"
    "components/ErrorDisplay.tsx"
    "lib/types.ts"
    "lib/csvParser.ts"
    "lib/timeframeAggregator.ts"
)

ALL_FILES_EXIST=true
for file in "${REQUIRED_FILES[@]}"; do
    if [ ! -f "$file" ]; then
        echo -e "   ${RED}✗${NC} Missing: $file"
        ALL_FILES_EXIST=false
    fi
done

if [ "$ALL_FILES_EXIST" = true ]; then
    print_result 0 "All required source files exist"
else
    print_result 1 "Some source files are missing"
fi
echo ""

# Test 6: TypeScript compilation check
echo "📋 Test 6: TypeScript Compilation"
if npx tsc --noEmit 2>&1 | grep -q "error"; then
    print_result 1 "TypeScript compilation has errors"
else
    print_result 0 "TypeScript compilation successful"
fi
echo ""

# Test 7: Check if dev server is running
echo "📋 Test 7: Development Server"
if curl -s http://localhost:3000 > /dev/null 2>&1; then
    print_result 0 "Development server is running on http://localhost:3000"
else
    echo -e "   ${YELLOW}⚠${NC}  Development server is not running"
    echo "   To start: npm run dev"
    print_result 1 "Development server is not running"
fi
echo ""

# Test 8: Check if page loads correctly
echo "📋 Test 8: Page Load"
if curl -s http://localhost:3000 2>&1 | grep -q "Bitcoin Chart Viewer"; then
    print_result 0 "Page loads with correct title"
else
    print_result 1 "Page does not load correctly"
fi
echo ""

# Summary
echo "===================================="
echo "📊 Test Summary"
echo "===================================="
echo -e "Total Tests: $((PASSED + FAILED))"
echo -e "${GREEN}Passed: $PASSED${NC}"
echo -e "${RED}Failed: $FAILED${NC}"
echo ""

if [ $FAILED -eq 0 ]; then
    echo -e "${GREEN}✅ All tests passed!${NC}"
    echo ""
    echo "Next steps:"
    echo "1. Open http://localhost:3000 in your browser"
    echo "2. Follow the manual testing guide: MANUAL_TESTING_GUIDE.md"
    echo "3. Complete the test checklist: TEST_VERIFICATION.md"
    exit 0
else
    echo -e "${RED}❌ Some tests failed. Please fix the issues above.${NC}"
    exit 1
fi
