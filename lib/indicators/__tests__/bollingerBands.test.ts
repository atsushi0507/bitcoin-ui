import { calculateBollingerBands } from '../bollingerBands';
import { OHLCData } from '../../types';

describe('calculateBollingerBands', () => {
  it('should return empty array when data is insufficient', () => {
    const data: OHLCData[] = [
      { time: 1, open: 100, high: 105, low: 95, close: 102 },
      { time: 2, open: 102, high: 107, low: 100, close: 105 },
    ];
    
    const result = calculateBollingerBands(data, 20, 2);
    expect(result).toEqual([]);
  });

  it('should return empty array when data is null or empty', () => {
    expect(calculateBollingerBands([], 20, 2)).toEqual([]);
  });

  it('should calculate Bollinger Bands correctly with simple data', () => {
    // Create 20 data points with close prices from 100 to 119
    const data: OHLCData[] = [];
    for (let i = 0; i < 20; i++) {
      data.push({
        time: i + 1,
        open: 100 + i,
        high: 105 + i,
        low: 95 + i,
        close: 100 + i,
      });
    }

    const result = calculateBollingerBands(data, 20, 2);
    
    // Should have 1 result (at index 19)
    expect(result.length).toBe(1);
    
    const bb = result[0];
    expect(bb.time).toBe(20);
    
    // SMA of 100-119 = 109.5
    expect(bb.middle).toBeCloseTo(109.5, 1);
    
    // Standard deviation of 100-119 ≈ 5.766
    // Upper band = 109.5 + 2 * 5.766 ≈ 121.03
    // Lower band = 109.5 - 2 * 5.766 ≈ 97.97
    expect(bb.upper).toBeGreaterThan(bb.middle);
    expect(bb.lower).toBeLessThan(bb.middle);
    expect(bb.upper - bb.middle).toBeCloseTo(bb.middle - bb.lower, 1);
  });

  it('should calculate Bollinger Bands for multiple periods', () => {
    // Create 25 data points
    const data: OHLCData[] = [];
    for (let i = 0; i < 25; i++) {
      data.push({
        time: i + 1,
        open: 100,
        high: 105,
        low: 95,
        close: 100 + Math.sin(i) * 10, // Oscillating prices
      });
    }

    const result = calculateBollingerBands(data, 20, 2);
    
    // Should have 6 results (indices 19-24)
    expect(result.length).toBe(6);
    
    // Each result should have upper > middle > lower
    result.forEach(bb => {
      expect(bb.upper).toBeGreaterThan(bb.middle);
      expect(bb.middle).toBeGreaterThan(bb.lower);
      expect(bb.time).toBeGreaterThan(0);
    });
  });

  it('should use custom period and standard deviation multiplier', () => {
    // Create 15 data points
    const data: OHLCData[] = [];
    for (let i = 0; i < 15; i++) {
      data.push({
        time: i + 1,
        open: 100,
        high: 105,
        low: 95,
        close: 100 + i,
      });
    }

    // Use period=10, stdDev=1
    const result = calculateBollingerBands(data, 10, 1);
    
    // Should have 6 results (indices 9-14)
    expect(result.length).toBe(6);
    
    const firstBB = result[0];
    // SMA of 100-109 = 104.5
    expect(firstBB.middle).toBeCloseTo(104.5, 1);
    
    // With stdDev=1, bands should be closer to middle
    const bandwidth1 = firstBB.upper - firstBB.lower;
    
    // Compare with stdDev=2
    const result2 = calculateBollingerBands(data, 10, 2);
    const bandwidth2 = result2[0].upper - result2[0].lower;
    
    // Bandwidth with stdDev=2 should be approximately double
    expect(bandwidth2).toBeCloseTo(bandwidth1 * 2, 1);
  });

  it('should handle constant prices correctly', () => {
    // Create data with constant close price
    const data: OHLCData[] = [];
    for (let i = 0; i < 20; i++) {
      data.push({
        time: i + 1,
        open: 100,
        high: 100,
        low: 100,
        close: 100,
      });
    }

    const result = calculateBollingerBands(data, 20, 2);
    
    expect(result.length).toBe(1);
    
    const bb = result[0];
    // With no variance, all bands should be equal
    expect(bb.middle).toBe(100);
    expect(bb.upper).toBe(100);
    expect(bb.lower).toBe(100);
  });
});
