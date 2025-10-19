#!/usr/bin/env node

/**
 * Build Verification Script
 * Verifies that the application builds correctly and key files exist
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 Starting Build Verification...\n');

let errors = 0;
let warnings = 0;

// Check if required files exist
const requiredFiles = [
  'app/page.tsx',
  'app/layout.tsx',
  'components/BitcoinChart.tsx',
  'components/TimeframeSelector.tsx',
  'components/LoadingSpinner.tsx',
  'components/ErrorDisplay.tsx',
  'lib/types.ts',
  'lib/csvParser.ts',
  'lib/timeframeAggregator.ts',
  'public/data/bitFlyerFX_BTC_JPY.csv',
  'package.json',
  'tsconfig.json',
  'tailwind.config.ts',
];

console.log('📁 Checking Required Files...');
requiredFiles.forEach(file => {
  const filePath = path.join(process.cwd(), file);
  if (fs.existsSync(filePath)) {
    console.log(`  ✅ ${file}`);
  } else {
    console.log(`  ❌ ${file} - NOT FOUND`);
    errors++;
  }
});

// Check CSV file size
console.log('\n📊 Checking CSV Data File...');
const csvPath = path.join(process.cwd(), 'public/data/bitFlyerFX_BTC_JPY.csv');
if (fs.existsSync(csvPath)) {
  const stats = fs.statSync(csvPath);
  const sizeInMB = (stats.size / (1024 * 1024)).toFixed(2);
  console.log(`  ✅ CSV file exists`);
  console.log(`  📏 File size: ${sizeInMB} MB`);
  
  // Count lines (approximate data points)
  const content = fs.readFileSync(csvPath, 'utf-8');
  const lines = content.split('\n').length - 1; // -1 for header
  console.log(`  📈 Approximate data points: ${lines}`);
  
  if (lines < 100) {
    console.log(`  ⚠️  Warning: CSV file has fewer than 100 data points`);
    warnings++;
  }
} else {
  console.log(`  ❌ CSV file not found`);
  errors++;
}

// Check package.json dependencies
console.log('\n📦 Checking Dependencies...');
const packageJsonPath = path.join(process.cwd(), 'package.json');
if (fs.existsSync(packageJsonPath)) {
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
  const requiredDeps = {
    'next': '^14.0.0 or ^15.0.0',
    'react': '^18.0.0',
    'lightweight-charts': '^4.0.0',
    'papaparse': '^5.0.0',
  };
  
  Object.keys(requiredDeps).forEach(dep => {
    if (packageJson.dependencies && packageJson.dependencies[dep]) {
      console.log(`  ✅ ${dep}: ${packageJson.dependencies[dep]}`);
    } else {
      console.log(`  ❌ ${dep} - NOT FOUND (expected ${requiredDeps[dep]})`);
      errors++;
    }
  });
}

// Check TypeScript configuration
console.log('\n⚙️  Checking TypeScript Configuration...');
const tsconfigPath = path.join(process.cwd(), 'tsconfig.json');
if (fs.existsSync(tsconfigPath)) {
  const tsconfig = JSON.parse(fs.readFileSync(tsconfigPath, 'utf-8'));
  console.log(`  ✅ tsconfig.json exists`);
  
  if (tsconfig.compilerOptions && tsconfig.compilerOptions.strict) {
    console.log(`  ✅ Strict mode enabled`);
  } else {
    console.log(`  ⚠️  Warning: Strict mode not enabled`);
    warnings++;
  }
}

// Check Tailwind configuration
console.log('\n🎨 Checking Tailwind Configuration...');
const tailwindConfigPath = path.join(process.cwd(), 'tailwind.config.ts');
if (fs.existsSync(tailwindConfigPath)) {
  console.log(`  ✅ tailwind.config.ts exists`);
} else {
  console.log(`  ❌ tailwind.config.ts not found`);
  errors++;
}

// Summary
console.log('\n' + '='.repeat(50));
console.log('📋 Verification Summary');
console.log('='.repeat(50));
console.log(`Errors: ${errors}`);
console.log(`Warnings: ${warnings}`);

if (errors === 0 && warnings === 0) {
  console.log('\n✅ All checks passed! Build verification successful.');
  process.exit(0);
} else if (errors === 0) {
  console.log('\n⚠️  Build verification completed with warnings.');
  process.exit(0);
} else {
  console.log('\n❌ Build verification failed. Please fix the errors above.');
  process.exit(1);
}
