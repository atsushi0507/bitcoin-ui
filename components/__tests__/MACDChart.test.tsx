import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import MACDChart from '../MACDChart';
import { MACDData } from '@/lib/types';

// Mock lightweight-charts
vi.mock('lightweight-charts', () => ({
  createChart: vi.fn(() => ({
    addLineSeries: vi.fn(() => ({
      setData: vi.fn(),
      createPriceLine: vi.fn(),
    })),
    addHistogramSeries: vi.fn(() => ({
      setData: vi.fn(),
    })),
    applyOptions: vi.fn(),
    remove: vi.fn(),
  })),
}));

// Mock ResizeObserver
class ResizeObserverMock {
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
}

global.ResizeObserver = ResizeObserverMock as any;

describe('MACDChart', () => {
  const mockMACDData: MACDData[] = [
    { time: 1609459200, macd: 100, signal: 90, histogram: 10 },
    { time: 1609545600, macd: 110, signal: 95, histogram: 15 },
    { time: 1609632000, macd: 95, signal: 100, histogram: -5 },
    { time: 1609718400, macd: 85, signal: 92, histogram: -7 },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('MACDチャートコンポーネントがレンダリングされる', () => {
    render(<MACDChart data={mockMACDData} />);
    
    const chartContainer = screen.getByRole('img', { name: /MACD指標チャート/i });
    expect(chartContainer).toBeInTheDocument();
  });

  it('空のデータ配列でもエラーなくレンダリングされる', () => {
    render(<MACDChart data={[]} />);
    
    const chartContainer = screen.getByRole('img', { name: /MACD指標チャート/i });
    expect(chartContainer).toBeInTheDocument();
  });

  it('適切なARIA属性が設定されている', () => {
    render(<MACDChart data={mockMACDData} />);
    
    const chartContainer = screen.getByRole('img');
    expect(chartContainer).toHaveAttribute('aria-label', 'MACD指標チャート');
  });

  it('チャートコンテナが適切なクラスを持つ', () => {
    render(<MACDChart data={mockMACDData} />);
    
    const chartContainer = screen.getByRole('img');
    expect(chartContainer).toHaveClass('w-full', 'h-full');
  });
});
