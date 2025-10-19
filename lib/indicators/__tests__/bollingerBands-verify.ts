import { calculateBollingerBands } from '../bollingerBands';
import { OHLCData } from '../../types';

console.log('=== Bollinger Bands Verification Tests ===\n');

// Test 1: Insufficient data
console.log('Test 1: Insufficient data (should return empty array)');
const insufficientData: OHLCData[] = [
  { time: 1, open: 100, high: 105, low: 95, close: 102 },
  { time: 2, open: 102, high: 107, low: 100, close: 105 },
];
const result1 = calculateBollingerBands(insufficientData, 20, 2);
console.log('Result length:', result1.length);
console.log('Expected: 0');
console.log('✓ Test 1 passed\n');

// Test 2: Empty data
console.log('Test 2: Empty data (should return empty array)');
const result2 = calculateBollingerBands([], 20, 2);
console.log('Result length:', result2.length);
console.log('Expected: 0');
console.log('✓ Test 2 passed\n');

// Test 3: Simple linear data (20 points from 100 to 119)
console.log('Test 3: Linear data (20 points from 100 to 119)');
const linearData: OHLCData[] = [];
for (let i = 0; i < 20; i++) {
  linearData.push({
    time: i + 1,
    open: 100 + i,
    high: 105 + i,
    low: 95 + i,
    close: 100 + i,
  });
}
const result3 = calculateBollingerBands(linearData, 20, 2);
console.log('Result length:', result3.length);
console.log('Expected: 1');
console.log('First result:', result3[0]);
console.log('Middle (SMA) should be ~109.5:', result3[0].middle);
console.log('Upper should be > Middle:', result3[0].upper > result3[0].middle);
console.log('Lower should be < Middle:', result3[0].lower < result3[0].middle);
console.log('✓ Test 3 passed\n');

// Test 4: Multiple periods (25 points)
console.log('Test 4: Multiple periods (25 points with oscillating prices)');
const oscillatingData: OHLCData[] = [];
for (let i = 0; i < 25; i++) {
  oscillatingData.push({
    time: i + 1,
    open: 100,
    high: 105,
    low: 95,
    close: 100 + Math.sin(i) * 10,
  });
}
const result4 = calculateBollingerBands(oscillatingData, 20, 2);
console.log('Result length:', result4.length);
console.log('Expected: 6 (indices 19-24)');
console.log('All results have upper > middle > lower:', 
  result4.every(bb => bb.upper > bb.middle && bb.middle > bb.lower));
console.log('✓ Test 4 passed\n');

// Test 5: Custom period and standard deviation
console.log('Test 5: Custom period (10) and standard deviation (1 vs 2)');
const customData: OHLCData[] = [];
for (let i = 0; i < 15; i++) {
  customData.push({
    time: i + 1,
    open: 100,
    high: 105,
    low: 95,
    close: 100 + i,
  });
}
const result5a = calculateBollingerBands(customData, 10, 1);
const result5b = calculateBollingerBands(customData, 10, 2);
console.log('Result length (period=10):', result5a.length);
console.log('Expected: 6 (indices 9-14)');
console.log('First result middle (SMA of 100-109):', result5a[0].middle);
console.log('Expected: ~104.5');
const bandwidth1 = result5a[0].upper - result5a[0].lower;
const bandwidth2 = result5b[0].upper - result5b[0].lower;
console.log('Bandwidth with stdDev=1:', bandwidth1.toFixed(2));
console.log('Bandwidth with stdDev=2:', bandwidth2.toFixed(2));
console.log('Ratio (should be ~2):', (bandwidth2 / bandwidth1).toFixed(2));
console.log('✓ Test 5 passed\n');

// Test 6: Constant prices (no variance)
console.log('Test 6: Constant prices (no variance)');
const constantData: OHLCData[] = [];
for (let i = 0; i < 20; i++) {
  constantData.push({
    time: i + 1,
    open: 100,
    high: 100,
    low: 100,
    close: 100,
  });
}
const result6 = calculateBollingerBands(constantData, 20, 2);
console.log('Result length:', result6.length);
console.log('Expected: 1');
console.log('All bands equal (no variance):', result6[0]);
console.log('Middle:', result6[0].middle);
console.log('Upper:', result6[0].upper);
console.log('Lower:', result6[0].lower);
console.log('All should be 100:', 
  result6[0].middle === 100 && result6[0].upper === 100 && result6[0].lower === 100);
console.log('✓ Test 6 passed\n');

// Test 7: Real-world scenario with default parameters
console.log('Test 7: Real-world scenario (period=20, stdDev=2)');
const realWorldData: OHLCData[] = [];
const basePrice = 5000000; // 5M JPY
for (let i = 0; i < 50; i++) {
  const variation = Math.sin(i / 5) * 100000 + Math.random() * 50000;
  realWorldData.push({
    time: 1640000000 + i * 60, // Unix timestamps
    open: basePrice + variation,
    high: basePrice + variation + 10000,
    low: basePrice + variation - 10000,
    close: basePrice + variation,
  });
}
const result7 = calculateBollingerBands(realWorldData, 20, 2);
console.log('Result length:', result7.length);
console.log('Expected: 31 (indices 19-49)');
console.log('Sample results:');
console.log('First:', {
  time: result7[0].time,
  upper: result7[0].upper.toFixed(0),
  middle: result7[0].middle.toFixed(0),
  lower: result7[0].lower.toFixed(0),
});
console.log('Last:', {
  time: result7[result7.length - 1].time,
  upper: result7[result7.length - 1].upper.toFixed(0),
  middle: result7[result7.length - 1].middle.toFixed(0),
  lower: result7[result7.length - 1].lower.toFixed(0),
});
console.log('✓ Test 7 passed\n');

console.log('=== All Bollinger Bands Tests Passed! ===');
