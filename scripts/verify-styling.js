#!/usr/bin/env node

/**
 * Styling Verification Script
 * Verifies that all styling improvements are properly implemented
 */

const fs = require('fs');
const path = require('path');

console.log('🎨 Verifying Phase 2 Styling Implementation...\n');

let allPassed = true;

// Helper function to check if file contains text
function fileContains(filePath, searchText, description) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const found = content.includes(searchText);
    
    if (found) {
      console.log(`✅ ${description}`);
    } else {
      console.log(`❌ ${description}`);
      allPassed = false;
    }
    
    return found;
  } catch (error) {
    console.log(`❌ ${description} - File not found: ${filePath}`);
    allPassed = false;
    return false;
  }
}

// Check globals.css
console.log('📄 Checking app/globals.css...');
fileContains('app/globals.css', '--chart-bg', 'CSS variable --chart-bg defined');
fileContains('app/globals.css', '--chart-border', 'CSS variable --chart-border defined');
fileContains('app/globals.css', 'chart-container', 'Chart container transition class defined');
fileContains('app/globals.css', 'custom-scrollbar', 'Custom scrollbar styles defined');
fileContains('app/globals.css', '@keyframes slideIn', 'Slide-in animation defined');
fileContains('app/globals.css', 'overflow: hidden', 'Body overflow hidden');
console.log('');

// Check page.tsx
console.log('📄 Checking app/page.tsx...');
fileContains('app/page.tsx', 'h-screen w-screen', 'Full viewport height and width');
fileContains('app/page.tsx', 'overflow-hidden', 'Overflow hidden on main container');
fileContains('app/page.tsx', 'flex-shrink-0', 'Header with flex-shrink-0');
fileContains('app/page.tsx', 'min-h-0', 'Chart container with min-h-0');
fileContains('app/page.tsx', 'focus:ring-2 focus:ring-blue-500', 'Settings button with focus ring');
console.log('');

// Check MultiChartContainer.tsx
console.log('📄 Checking components/MultiChartContainer.tsx...');
fileContains('components/MultiChartContainer.tsx', 'chart-container', 'Chart container class applied');
fileContains('components/MultiChartContainer.tsx', 'border-t-2', 'Thicker borders between charts');
console.log('');

// Check SettingsPanel.tsx
console.log('📄 Checking components/SettingsPanel.tsx...');
fileContains('components/SettingsPanel.tsx', 'w-96', 'Desktop width increased to w-96');
fileContains('components/SettingsPanel.tsx', 'h-[60vh]', 'Mobile height increased to 60vh');
fileContains('components/SettingsPanel.tsx', 'rounded-t-3xl', 'Rounded corners for mobile');
fileContains('components/SettingsPanel.tsx', 'bg-gradient-to-r', 'Gradient background on header');
fileContains('components/SettingsPanel.tsx', 'custom-scrollbar', 'Custom scrollbar class applied');
fileContains('components/SettingsPanel.tsx', 'color?:', 'Color prop for checkbox items');
fileContains('components/SettingsPanel.tsx', 'description', 'Description prop for checkbox items');
console.log('');

// Check TimeframeSelector.tsx
console.log('📄 Checking components/TimeframeSelector.tsx...');
fileContains('components/TimeframeSelector.tsx', 'gap-1.5 md:gap-2', 'Reduced gap for better spacing');
fileContains('components/TimeframeSelector.tsx', 'bg-gradient-to-r', 'Gradient for selected button');
fileContains('components/TimeframeSelector.tsx', 'shadow-lg', 'Enhanced shadow for selected state');
fileContains('components/TimeframeSelector.tsx', 'border border-gray-300', 'Border for unselected buttons');
fileContains('components/TimeframeSelector.tsx', 'active:scale-95', 'Active state animation');
fileContains('components/TimeframeSelector.tsx', 'font-semibold', 'Semibold font weight');
console.log('');

// Check chart components for consistent styling
console.log('📄 Checking chart components...');
fileContains('components/CandlestickChart.tsx', '#26a69a', 'Candlestick upColor (green)');
fileContains('components/CandlestickChart.tsx', '#ef5350', 'Candlestick downColor (red)');
fileContains('components/CandlestickChart.tsx', '#2196F3', 'EMA12 color (blue)');
fileContains('components/CandlestickChart.tsx', '#FF9800', 'EMA26 color (orange)');
fileContains('components/MACDChart.tsx', '#2196F3', 'MACD line color (blue)');
fileContains('components/MACDChart.tsx', '#F44336', 'Signal line color (red)');
fileContains('components/RSIChart.tsx', '#9C27B0', 'RSI line color (purple)');
console.log('');

// Summary
console.log('═══════════════════════════════════════════════════════');
if (allPassed) {
  console.log('✅ All styling checks passed!');
  console.log('');
  console.log('Styling improvements implemented:');
  console.log('  • Enhanced global styles with CSS variables');
  console.log('  • Improved responsive layout for mobile and desktop');
  console.log('  • Better settings panel with gradient and icons');
  console.log('  • Enhanced timeframe selector with gradients');
  console.log('  • Consistent color scheme across all charts');
  console.log('  • Smooth animations and transitions');
  console.log('  • Custom scrollbar styling');
  console.log('  • Improved accessibility with focus states');
  process.exit(0);
} else {
  console.log('❌ Some styling checks failed. Please review the output above.');
  process.exit(1);
}
