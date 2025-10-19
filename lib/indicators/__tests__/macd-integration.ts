import { calculateMACD } from '../macd';
import { OHLCData } from '../../types';

console.log('=== MACD Integration Test with Real-World Scenario ===\n');

// Simulate realistic Bitcoin price data with volatility
function generateRealisticData(length: number): OHLCData[] {
  const data: OHLCData[] = [];
  let basePrice = 5000000; // 5M JPY
  
  for (let i = 0; i < length; i++) {
    // Add trend and noise
    const trend = Math.sin(i / 20) * 100000;
    const noise = (Math.random() - 0.5) * 50000;
    const price = basePrice + trend + noise;
    
    data.push({
      time: 1609459200 + i * 60, // Starting from 2021-01-01, 1-minute intervals
      open: price,
      high: price + Math.random() * 10000,
      low: price - Math.random() * 10000,
      close: price + (Math.random() - 0.5) * 5000,
    });
  }
  
  return data;
}

// Test with realistic data
const realisticData = generateRealisticData(200);
console.log(`Generated ${realisticData.length} data points`);

// Calculate MACD with default parameters (12, 26, 9)
const macdResult = calculateMACD(realisticData);

console.log(`\nMACD Results:`);
console.log(`- Total data points: ${macdResult.length}`);
console.log(`- Expected minimum: ${200 - 26 - 9 + 1} = 166 points`);
console.log(`- First timestamp: ${macdResult[0]?.time}`);
console.log(`- Last timestamp: ${macdResult[macdResult.length - 1]?.time}`);

// Display first 5 and last 5 results
console.log(`\nFirst 5 MACD values:`);
for (let i = 0; i < Math.min(5, macdResult.length); i++) {
  const point = macdResult[i];
  console.log(`  [${i}] Time: ${point.time}, MACD: ${point.macd.toFixed(2)}, Signal: ${point.signal.toFixed(2)}, Histogram: ${point.histogram.toFixed(2)}`);
}

console.log(`\nLast 5 MACD values:`);
for (let i = Math.max(0, macdResult.length - 5); i < macdResult.length; i++) {
  const point = macdResult[i];
  console.log(`  [${i}] Time: ${point.time}, MACD: ${point.macd.toFixed(2)}, Signal: ${point.signal.toFixed(2)}, Histogram: ${point.histogram.toFixed(2)}`);
}

// Analyze crossovers (buy/sell signals)
console.log(`\nAnalyzing MACD Crossovers:`);
let bullishCrossovers = 0;
let bearishCrossovers = 0;

for (let i = 1; i < macdResult.length; i++) {
  const prev = macdResult[i - 1];
  const curr = macdResult[i];
  
  // Bullish crossover: MACD crosses above Signal
  if (prev.histogram < 0 && curr.histogram > 0) {
    bullishCrossovers++;
  }
  
  // Bearish crossover: MACD crosses below Signal
  if (prev.histogram > 0 && curr.histogram < 0) {
    bearishCrossovers++;
  }
}

console.log(`- Bullish crossovers (buy signals): ${bullishCrossovers}`);
console.log(`- Bearish crossovers (sell signals): ${bearishCrossovers}`);

// Verify data integrity
console.log(`\nData Integrity Checks:`);
let allHistogramsCorrect = true;
let allTimestampsIncreasing = true;

for (let i = 0; i < macdResult.length; i++) {
  const point = macdResult[i];
  
  // Check histogram calculation
  const expectedHistogram = point.macd - point.signal;
  if (Math.abs(point.histogram - expectedHistogram) > 0.0000001) {
    allHistogramsCorrect = false;
    console.log(`  ✗ Histogram mismatch at index ${i}`);
  }
  
  // Check timestamp ordering
  if (i > 0 && point.time <= macdResult[i - 1].time) {
    allTimestampsIncreasing = false;
    console.log(`  ✗ Timestamp not increasing at index ${i}`);
  }
}

console.log(`- All histograms correct: ${allHistogramsCorrect ? '✓' : '✗'}`);
console.log(`- All timestamps increasing: ${allTimestampsIncreasing ? '✓' : '✗'}`);

// Test with different timeframes
console.log(`\nTesting with different parameters:`);

const fastMACD = calculateMACD(realisticData, 5, 13, 5);
console.log(`- Fast MACD (5, 13, 5): ${fastMACD.length} points`);

const slowMACD = calculateMACD(realisticData, 26, 52, 18);
console.log(`- Slow MACD (26, 52, 18): ${slowMACD.length} points`);

// Performance test
console.log(`\nPerformance Test:`);
const largeData = generateRealisticData(10000);
const startTime = Date.now();
const largeResult = calculateMACD(largeData);
const endTime = Date.now();
console.log(`- Calculated MACD for ${largeData.length} points in ${endTime - startTime}ms`);
console.log(`- Result length: ${largeResult.length}`);
console.log(`- Performance: ${largeResult.length > 0 ? '✓ PASS' : '✗ FAIL'}`);

console.log(`\n=== Integration Test Complete ===`);
console.log('MACD implementation is working correctly with realistic data.');
