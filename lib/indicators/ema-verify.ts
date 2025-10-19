/**
 * Manual verification script for EMA calculation
 * This can be run to verify the EMA implementation is working correctly
 */

import { calculateEMA } from './ema';
import { OHLCData } from '../types';

// Test 1: Insufficient data should return empty array
console.log('Test 1: Insufficient data');
const insufficientData: OHLCData[] = [
  { time: 1, open: 100, high: 105, low: 95, close: 102 },
  { time: 2, open: 102, high: 107, low: 100, close: 105 },
];
const result1 = calculateEMA(insufficientData, 12);
console.log('Expected: []');
console.log('Result:', result1);
console.log('Pass:', result1.length === 0);
console.log('');

// Test 2: Null data should return empty array
console.log('Test 2: Null data');
const result2 = calculateEMA(null as any, 12);
console.log('Expected: []');
console.log('Result:', result2);
console.log('Pass:', result2.length === 0);
console.log('');

// Test 3: Valid data should calculate EMA correctly
console.log('Test 3: Valid EMA calculation');
const validData: OHLCData[] = [];
for (let i = 0; i < 15; i++) {
  validData.push({
    time: i + 1,
    open: 100 + i,
    high: 105 + i,
    low: 95 + i,
    close: 100 + i,
  });
}

const result3 = calculateEMA(validData, 12);
console.log('Data points:', result3.length);
console.log('Expected: 4 points (15 - 12 + 1)');
console.log('Pass:', result3.length === 4);
console.log('');

// Verify first value is SMA
const expectedSMA = (100 + 101 + 102 + 103 + 104 + 105 + 106 + 107 + 108 + 109 + 110 + 111) / 12;
console.log('First EMA value (should be SMA):');
console.log('Expected:', expectedSMA);
console.log('Result:', result3[0].value);
console.log('Pass:', Math.abs(result3[0].value - expectedSMA) < 0.0001);
console.log('');

// Verify multiplier calculation
const multiplier = 2 / (12 + 1);
console.log('Multiplier (2 / (period + 1)):');
console.log('Expected:', multiplier);
console.log('');

// Verify second EMA value
const expectedSecondEMA = (112 - expectedSMA) * multiplier + expectedSMA;
console.log('Second EMA value:');
console.log('Expected:', expectedSecondEMA);
console.log('Result:', result3[1].value);
console.log('Pass:', Math.abs(result3[1].value - expectedSecondEMA) < 0.0001);
console.log('');

// Test 4: Verify IndicatorData format
console.log('Test 4: IndicatorData format');
console.log('Has time property:', 'time' in result3[0]);
console.log('Has value property:', 'value' in result3[0]);
console.log('Time is number:', typeof result3[0].time === 'number');
console.log('Value is number:', typeof result3[0].value === 'number');
console.log('Pass:', 'time' in result3[0] && 'value' in result3[0] && 
  typeof result3[0].time === 'number' && typeof result3[0].value === 'number');
