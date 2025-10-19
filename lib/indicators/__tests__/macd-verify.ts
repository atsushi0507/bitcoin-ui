import { calculateMACD } from '../macd';
import { OHLCData } from '../../types';

console.log('=== MACD Calculation Verification ===\n');

// Test 1: Insufficient data
console.log('Test 1: Insufficient data (should return empty array)');
const insufficientData: OHLCData[] = Array.from({ length: 30 }, (_, i) => ({
  time: i,
  open: 100,
  high: 105,
  low: 95,
  close: 100,
}));
const result1 = calculateMACD(insufficientData);
console.log(`Result length: ${result1.length}`);
console.log(`Expected: 0`);
console.log(`✓ Test 1 passed: ${result1.length === 0}\n`);

// Test 2: Sufficient data with uptrend
console.log('Test 2: Uptrend data (MACD should be positive)');
const uptrendData: OHLCData[] = Array.from({ length: 100 }, (_, i) => ({
  time: i,
  open: 100 + i * 2,
  high: 105 + i * 2,
  low: 95 + i * 2,
  close: 100 + i * 2,
}));
const result2 = calculateMACD(uptrendData);
console.log(`Result length: ${result2.length}`);
console.log(`Expected: > 0`);
if (result2.length > 0) {
  const lastPoint = result2[result2.length - 1];
  console.log(`Last MACD value: ${lastPoint.macd.toFixed(4)}`);
  console.log(`Last Signal value: ${lastPoint.signal.toFixed(4)}`);
  console.log(`Last Histogram value: ${lastPoint.histogram.toFixed(4)}`);
  console.log(`✓ Test 2 passed: ${lastPoint.macd > 0}\n`);
} else {
  console.log('✗ Test 2 failed: No results\n');
}

// Test 3: Downtrend data
console.log('Test 3: Downtrend data (MACD should be negative)');
const downtrendData: OHLCData[] = Array.from({ length: 100 }, (_, i) => ({
  time: i,
  open: 200 - i * 2,
  high: 205 - i * 2,
  low: 195 - i * 2,
  close: 200 - i * 2,
}));
const result3 = calculateMACD(downtrendData);
console.log(`Result length: ${result3.length}`);
if (result3.length > 0) {
  const lastPoint = result3[result3.length - 1];
  console.log(`Last MACD value: ${lastPoint.macd.toFixed(4)}`);
  console.log(`Last Signal value: ${lastPoint.signal.toFixed(4)}`);
  console.log(`Last Histogram value: ${lastPoint.histogram.toFixed(4)}`);
  console.log(`✓ Test 3 passed: ${lastPoint.macd < 0}\n`);
} else {
  console.log('✗ Test 3 failed: No results\n');
}

// Test 4: Flat price data
console.log('Test 4: Flat price data (MACD should be ~0)');
const flatData: OHLCData[] = Array.from({ length: 100 }, (_, i) => ({
  time: i,
  open: 100,
  high: 100,
  low: 100,
  close: 100,
}));
const result4 = calculateMACD(flatData);
console.log(`Result length: ${result4.length}`);
if (result4.length > 0) {
  const lastPoint = result4[result4.length - 1];
  console.log(`Last MACD value: ${lastPoint.macd.toFixed(10)}`);
  console.log(`Last Signal value: ${lastPoint.signal.toFixed(10)}`);
  console.log(`Last Histogram value: ${lastPoint.histogram.toFixed(10)}`);
  const isNearZero = Math.abs(lastPoint.macd) < 0.0001 && 
                     Math.abs(lastPoint.signal) < 0.0001 && 
                     Math.abs(lastPoint.histogram) < 0.0001;
  console.log(`✓ Test 4 passed: ${isNearZero}\n`);
} else {
  console.log('✗ Test 4 failed: No results\n');
}

// Test 5: Histogram calculation
console.log('Test 5: Histogram = MACD - Signal');
const testData: OHLCData[] = Array.from({ length: 100 }, (_, i) => ({
  time: i,
  open: 100 + Math.sin(i / 10) * 10,
  high: 105 + Math.sin(i / 10) * 10,
  low: 95 + Math.sin(i / 10) * 10,
  close: 100 + Math.sin(i / 10) * 10,
}));
const result5 = calculateMACD(testData);
let histogramCorrect = true;
result5.forEach(point => {
  const expectedHistogram = point.macd - point.signal;
  if (Math.abs(point.histogram - expectedHistogram) > 0.0000001) {
    histogramCorrect = false;
  }
});
console.log(`All histogram values correct: ${histogramCorrect}`);
console.log(`✓ Test 5 passed: ${histogramCorrect}\n`);

// Test 6: Timestamps are monotonically increasing
console.log('Test 6: Timestamps are monotonically increasing');
const timeData: OHLCData[] = Array.from({ length: 100 }, (_, i) => ({
  time: i * 60,
  open: 100 + Math.random() * 10,
  high: 110 + Math.random() * 10,
  low: 90 + Math.random() * 10,
  close: 100 + Math.random() * 10,
}));
const result6 = calculateMACD(timeData);
let timestampsIncreasing = true;
for (let i = 1; i < result6.length; i++) {
  if (result6[i].time <= result6[i - 1].time) {
    timestampsIncreasing = false;
    break;
  }
}
console.log(`Timestamps monotonically increasing: ${timestampsIncreasing}`);
console.log(`✓ Test 6 passed: ${timestampsIncreasing}\n`);

// Test 7: Custom periods
console.log('Test 7: Custom periods (5, 13, 5)');
const result7 = calculateMACD(testData, 5, 13, 5);
console.log(`Result length: ${result7.length}`);
console.log(`Expected: > 0`);
console.log(`✓ Test 7 passed: ${result7.length > 0}\n`);

// Summary
console.log('=== Verification Complete ===');
console.log('All tests should pass for correct MACD implementation.');
