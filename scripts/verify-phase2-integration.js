#!/usr/bin/env node

/**
 * Phase 2 Integration Verification Script
 * 
 * This script verifies that all Phase 2 components are properly integrated
 * into the main page component.
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 Verifying Phase 2 Integration...\n');

const pageFile = path.join(__dirname, '../app/page.tsx');
const pageContent = fs.readFileSync(pageFile, 'utf-8');

const checks = [
  {
    name: 'useChartSettings hook imported',
    test: () => pageContent.includes("import { useChartSettings } from '@/hooks/useChartSettings'"),
  },
  {
    name: 'Indicator calculation functions imported',
    test: () => 
      pageContent.includes("import { calculateEMA } from '@/lib/indicators/ema'") &&
      pageContent.includes("import { calculateBollingerBands } from '@/lib/indicators/bollingerBands'") &&
      pageContent.includes("import { calculateMACD } from '@/lib/indicators/macd'") &&
      pageContent.includes("import { calculateRSI } from '@/lib/indicators/rsi'"),
  },
  {
    name: 'SettingsPanel component imported',
    test: () => pageContent.includes("import SettingsPanel from '@/components/SettingsPanel'"),
  },
  {
    name: 'MultiChartContainer component imported',
    test: () => pageContent.includes("import MultiChartContainer from '@/components/MultiChartContainer'"),
  },
  {
    name: 'Settings state management',
    test: () => 
      pageContent.includes('const { settings, updateSettings } = useChartSettings()') &&
      pageContent.includes('const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false)'),
  },
  {
    name: 'EMA12 calculation with memoization',
    test: () => 
      pageContent.includes('const ema12Data = useMemo(') &&
      pageContent.includes('calculateEMA(ohlcData, 12)') &&
      pageContent.includes('settings.showEMA12'),
  },
  {
    name: 'EMA26 calculation with memoization',
    test: () => 
      pageContent.includes('const ema26Data = useMemo(') &&
      pageContent.includes('calculateEMA(ohlcData, 26)') &&
      pageContent.includes('settings.showEMA26'),
  },
  {
    name: 'Bollinger Bands calculation with memoization',
    test: () => 
      pageContent.includes('const bollingerBandsData = useMemo(') &&
      pageContent.includes('calculateBollingerBands(ohlcData, 20, 2)') &&
      pageContent.includes('settings.showBollingerBands'),
  },
  {
    name: 'MACD calculation with memoization',
    test: () => 
      pageContent.includes('const macdData = useMemo(') &&
      pageContent.includes('calculateMACD(ohlcData, 12, 26, 9)') &&
      pageContent.includes('settings.showMACD'),
  },
  {
    name: 'RSI calculation with memoization',
    test: () => 
      pageContent.includes('const rsiData = useMemo(') &&
      pageContent.includes('calculateRSI(ohlcData, 14)') &&
      pageContent.includes('settings.showRSI'),
  },
  {
    name: 'Settings button in header',
    test: () => 
      pageContent.includes('onClick={() => setIsSettingsOpen(true)}') &&
      pageContent.includes('aria-label="チャート設定を開く"'),
  },
  {
    name: 'MultiChartContainer with all props',
    test: () => 
      pageContent.includes('<MultiChartContainer') &&
      pageContent.includes('ohlcData={ohlcData}') &&
      pageContent.includes('ema12={ema12Data}') &&
      pageContent.includes('ema26={ema26Data}') &&
      pageContent.includes('bollingerBands={bollingerBandsData}') &&
      pageContent.includes('macdData={macdData}') &&
      pageContent.includes('rsiData={rsiData}') &&
      pageContent.includes('settings={settings}'),
  },
  {
    name: 'SettingsPanel component rendered',
    test: () => 
      pageContent.includes('<SettingsPanel') &&
      pageContent.includes('settings={settings}') &&
      pageContent.includes('onSettingsChange={updateSettings}') &&
      pageContent.includes('isOpen={isSettingsOpen}') &&
      pageContent.includes('onClose={() => setIsSettingsOpen(false)}'),
  },
  {
    name: 'Error handling for indicator calculations',
    test: () => {
      const emaErrorHandling = pageContent.match(/try\s*{[\s\S]*?calculateEMA[\s\S]*?}\s*catch/g);
      const bbErrorHandling = pageContent.match(/try\s*{[\s\S]*?calculateBollingerBands[\s\S]*?}\s*catch/g);
      const macdErrorHandling = pageContent.match(/try\s*{[\s\S]*?calculateMACD[\s\S]*?}\s*catch/g);
      const rsiErrorHandling = pageContent.match(/try\s*{[\s\S]*?calculateRSI[\s\S]*?}\s*catch/g);
      return emaErrorHandling && bbErrorHandling && macdErrorHandling && rsiErrorHandling;
    },
  },
  {
    name: 'Conditional calculation based on settings',
    test: () => {
      const conditionalChecks = [
        'if (!ohlcData || !settings.showEMA12) return undefined',
        'if (!ohlcData || !settings.showEMA26) return undefined',
        'if (!ohlcData || !settings.showBollingerBands) return undefined',
        'if (!ohlcData || !settings.showMACD) return undefined',
        'if (!ohlcData || !settings.showRSI) return undefined',
      ];
      return conditionalChecks.every(check => pageContent.includes(check));
    },
  },
];

let passed = 0;
let failed = 0;

checks.forEach((check, index) => {
  const result = check.test();
  if (result) {
    console.log(`✅ ${index + 1}. ${check.name}`);
    passed++;
  } else {
    console.log(`❌ ${index + 1}. ${check.name}`);
    failed++;
  }
});

console.log('\n' + '='.repeat(50));
console.log(`Total: ${checks.length} checks`);
console.log(`Passed: ${passed} ✅`);
console.log(`Failed: ${failed} ❌`);
console.log('='.repeat(50));

if (failed === 0) {
  console.log('\n🎉 All Phase 2 integration checks passed!');
  process.exit(0);
} else {
  console.log('\n⚠️  Some checks failed. Please review the implementation.');
  process.exit(1);
}
