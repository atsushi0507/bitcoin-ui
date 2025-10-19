import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import RSIChart from '../RSIChart';
import { IndicatorData } from '@/lib/types';

// lightweight-chartsのモック
vi.mock('lightweight-charts', () => ({
  createChart: vi.fn(() => ({
    addLineSeries: vi.fn(() => ({
      setData: vi.fn(),
      createPriceLine: vi.fn(),
      applyOptions: vi.fn(),
    })),
    applyOptions: vi.fn(),
    priceScale: vi.fn(() => ({
      applyOptions: vi.fn(),
    })),
    remove: vi.fn(),
  })),
}));

// ResizeObserverのモック
class ResizeObserverMock {
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
}

global.ResizeObserver = ResizeObserverMock as any;

describe('RSIChart', () => {
  const mockData: IndicatorData[] = [
    { time: 1609459200, value: 45.5 },
    { time: 1609459260, value: 52.3 },
    { time: 1609459320, value: 68.7 },
    { time: 1609459380, value: 75.2 },
    { time: 1609459440, value: 42.1 },
    { time: 1609459500, value: 28.5 },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.clearAllTimers();
  });

  it('RSIチャートコンポーネントがレンダリングされる', () => {
    render(<RSIChart data={mockData} />);
    
    const chartContainer = screen.getByRole('img', { name: /RSI指標チャート/i });
    expect(chartContainer).toBeDefined();
  });

  it('空のデータ配列でもエラーなくレンダリングされる', () => {
    render(<RSIChart data={[]} />);
    
    const chartContainer = screen.getByRole('img', { name: /RSI指標チャート/i });
    expect(chartContainer).toBeDefined();
  });

  it('データが更新されたときにチャートが更新される', () => {
    const { rerender } = render(<RSIChart data={mockData} />);
    
    const newData: IndicatorData[] = [
      { time: 1609459200, value: 55.0 },
      { time: 1609459260, value: 60.0 },
    ];
    
    rerender(<RSIChart data={newData} />);
    
    const chartContainer = screen.getByRole('img', { name: /RSI指標チャート/i });
    expect(chartContainer).toBeDefined();
  });

  it('アクセシビリティ属性が正しく設定されている', () => {
    render(<RSIChart data={mockData} />);
    
    const chartContainer = screen.getByRole('img');
    expect(chartContainer.getAttribute('aria-label')).toBe('RSI指標チャート');
  });
});
