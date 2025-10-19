import { describe, it, expect } from 'vitest';
import { calculateMACD } from '../macd';
import { OHLCData } from '../../types';

describe('calculateMACD', () => {
  it('should return empty array when data is insufficient', () => {
    const data: OHLCData[] = Array.from({ length: 30 }, (_, i) => ({
      time: i,
      open: 100,
      high: 105,
      low: 95,
      close: 100,
    }));

    const result = calculateMACD(data);
    expect(result).toEqual([]);
  });

  it('should calculate MACD correctly with sufficient data', () => {
    // Create test data with 50 points
    const data: OHLCData[] = Array.from({ length: 50 }, (_, i) => ({
      time: i,
      open: 100 + i,
      high: 105 + i,
      low: 95 + i,
      close: 100 + i,
    }));

    const result = calculateMACD(data);
    
    // Should have results (50 - 26 - 9 + 1 = 16 points)
    expect(result.length).toBeGreaterThan(0);
    
    // Each result should have all required fields
    result.forEach(point => {
      expect(point).toHaveProperty('time');
      expect(point).toHaveProperty('macd');
      expect(point).toHaveProperty('signal');
      expect(point).toHaveProperty('histogram');
      
      // Histogram should equal MACD - Signal
      expect(point.histogram).toBeCloseTo(point.macd - point.signal, 10);
    });
  });

  it('should calculate MACD with uptrend data', () => {
    // Create uptrend data
    const data: OHLCData[] = Array.from({ length: 100 }, (_, i) => ({
      time: i,
      open: 100 + i * 2,
      high: 105 + i * 2,
      low: 95 + i * 2,
      close: 100 + i * 2,
    }));

    const result = calculateMACD(data);
    
    expect(result.length).toBeGreaterThan(0);
    
    // In an uptrend, MACD should generally be positive
    const lastPoint = result[result.length - 1];
    expect(lastPoint.macd).toBeGreaterThan(0);
  });

  it('should calculate MACD with downtrend data', () => {
    // Create downtrend data
    const data: OHLCData[] = Array.from({ length: 100 }, (_, i) => ({
      time: i,
      open: 200 - i * 2,
      high: 205 - i * 2,
      low: 195 - i * 2,
      close: 200 - i * 2,
    }));

    const result = calculateMACD(data);
    
    expect(result.length).toBeGreaterThan(0);
    
    // In a downtrend, MACD should generally be negative
    const lastPoint = result[result.length - 1];
    expect(lastPoint.macd).toBeLessThan(0);
  });

  it('should use custom periods correctly', () => {
    const data: OHLCData[] = Array.from({ length: 100 }, (_, i) => ({
      time: i,
      open: 100 + Math.sin(i / 10) * 10,
      high: 105 + Math.sin(i / 10) * 10,
      low: 95 + Math.sin(i / 10) * 10,
      close: 100 + Math.sin(i / 10) * 10,
    }));

    const result = calculateMACD(data, 5, 13, 5);
    
    expect(result.length).toBeGreaterThan(0);
    
    // Should have all required fields
    result.forEach(point => {
      expect(point).toHaveProperty('time');
      expect(point).toHaveProperty('macd');
      expect(point).toHaveProperty('signal');
      expect(point).toHaveProperty('histogram');
    });
  });

  it('should have monotonically increasing timestamps', () => {
    const data: OHLCData[] = Array.from({ length: 100 }, (_, i) => ({
      time: i * 60, // 1 minute intervals
      open: 100 + Math.random() * 10,
      high: 110 + Math.random() * 10,
      low: 90 + Math.random() * 10,
      close: 100 + Math.random() * 10,
    }));

    const result = calculateMACD(data);
    
    for (let i = 1; i < result.length; i++) {
      expect(result[i].time).toBeGreaterThan(result[i - 1].time);
    }
  });

  it('should handle flat price data', () => {
    const data: OHLCData[] = Array.from({ length: 100 }, (_, i) => ({
      time: i,
      open: 100,
      high: 100,
      low: 100,
      close: 100,
    }));

    const result = calculateMACD(data);
    
    expect(result.length).toBeGreaterThan(0);
    
    // With flat prices, MACD, Signal, and Histogram should all be 0
    result.forEach(point => {
      expect(Math.abs(point.macd)).toBeLessThan(0.0001);
      expect(Math.abs(point.signal)).toBeLessThan(0.0001);
      expect(Math.abs(point.histogram)).toBeLessThan(0.0001);
    });
  });
});
