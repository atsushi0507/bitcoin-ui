#!/bin/bash

# Quick Visual Check Script
# This script helps verify the application is running correctly

echo "🚀 Bitcoin Chart Viewer - Quick Visual Check"
echo "=============================================="
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "❌ node_modules not found. Please run: npm install"
    exit 1
fi

echo "✅ Dependencies installed"
echo ""

# Check if data file exists
if [ ! -f "public/data/bitFlyerFX_BTC_JPY.csv" ]; then
    echo "❌ Data file not found at public/data/bitFlyerFX_BTC_JPY.csv"
    exit 1
fi

echo "✅ Data file exists"
echo ""

# Check if all required component files exist
echo "📦 Checking component files..."

components=(
    "components/CandlestickChart.tsx"
    "components/MACDChart.tsx"
    "components/RSIChart.tsx"
    "components/SettingsPanel.tsx"
    "components/MultiChartContainer.tsx"
    "components/TimeframeSelector.tsx"
    "components/LoadingSpinner.tsx"
    "components/ErrorDisplay.tsx"
)

for component in "${components[@]}"; do
    if [ -f "$component" ]; then
        echo "  ✅ $component"
    else
        echo "  ❌ $component - MISSING"
        exit 1
    fi
done

echo ""
echo "📊 Checking indicator files..."

indicators=(
    "lib/indicators/ema.ts"
    "lib/indicators/bollingerBands.ts"
    "lib/indicators/macd.ts"
    "lib/indicators/rsi.ts"
)

for indicator in "${indicators[@]}"; do
    if [ -f "$indicator" ]; then
        echo "  ✅ $indicator"
    else
        echo "  ❌ $indicator - MISSING"
        exit 1
    fi
done

echo ""
echo "🎣 Checking hooks..."

if [ -f "hooks/useChartSettings.ts" ]; then
    echo "  ✅ hooks/useChartSettings.ts"
else
    echo "  ❌ hooks/useChartSettings.ts - MISSING"
    exit 1
fi

echo ""
echo "🔧 Checking main page..."

if [ -f "app/page.tsx" ]; then
    echo "  ✅ app/page.tsx"
else
    echo "  ❌ app/page.tsx - MISSING"
    exit 1
fi

echo ""
echo "=============================================="
echo "✅ All files present!"
echo ""
echo "📋 Next steps:"
echo ""
echo "1. Start the development server:"
echo "   npm run dev"
echo ""
echo "2. Open your browser to:"
echo "   http://localhost:3000"
echo ""
echo "3. Verify the following:"
echo "   ✓ Candlestick chart displays"
echo "   ✓ EMA12 (blue) and EMA26 (orange) lines visible"
echo "   ✓ Bollinger Bands visible"
echo "   ✓ MACD panel below main chart"
echo "   ✓ RSI panel below MACD"
echo "   ✓ Settings button (⚙️) in top-right"
echo "   ✓ Click settings to toggle indicators"
echo "   ✓ Zoom and pan work on all charts"
echo "   ✓ Charts synchronize"
echo ""
echo "4. For detailed testing, see:"
echo "   PHASE2_MANUAL_TESTING_GUIDE.md"
echo ""
echo "🎉 Ready to test!"
