import { renderHook, act } from '@testing-library/react';
import { useChartSettings } from '../useChartSettings';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

describe('useChartSettings', () => {
  beforeEach(() => {
    localStorageMock.clear();
  });

  it('should initialize with default settings', () => {
    const { result } = renderHook(() => useChartSettings());

    expect(result.current.settings).toEqual({
      showEMA12: true,
      showEMA26: true,
      showBollingerBands: true,
      showMACD: true,
      showRSI: true,
    });
  });

  it('should load settings from localStorage on mount', () => {
    const savedSettings = {
      showEMA12: false,
      showEMA26: true,
      showBollingerBands: false,
      showMACD: true,
      showRSI: false,
    };
    localStorageMock.setItem('chartSettings', JSON.stringify(savedSettings));

    const { result } = renderHook(() => useChartSettings());

    expect(result.current.settings).toEqual(savedSettings);
  });

  it('should update settings and save to localStorage', () => {
    const { result } = renderHook(() => useChartSettings());

    act(() => {
      result.current.updateSettings({ showEMA12: false });
    });

    expect(result.current.settings.showEMA12).toBe(false);
    expect(result.current.settings.showEMA26).toBe(true); // Other settings unchanged

    const saved = localStorageMock.getItem('chartSettings');
    expect(saved).toBeTruthy();
    const parsed = JSON.parse(saved!);
    expect(parsed.showEMA12).toBe(false);
  });

  it('should handle partial updates', () => {
    const { result } = renderHook(() => useChartSettings());

    act(() => {
      result.current.updateSettings({ 
        showMACD: false, 
        showRSI: false 
      });
    });

    expect(result.current.settings).toEqual({
      showEMA12: true,
      showEMA26: true,
      showBollingerBands: true,
      showMACD: false,
      showRSI: false,
    });
  });

  it('should handle localStorage errors gracefully', () => {
    // Mock localStorage to throw error
    const originalSetItem = localStorageMock.setItem;
    localStorageMock.setItem = () => {
      throw new Error('Storage quota exceeded');
    };

    const { result } = renderHook(() => useChartSettings());

    // Should not throw error
    act(() => {
      result.current.updateSettings({ showEMA12: false });
    });

    // Settings should still be updated in state
    expect(result.current.settings.showEMA12).toBe(false);

    // Restore original setItem
    localStorageMock.setItem = originalSetItem;
  });

  it('should handle invalid JSON in localStorage', () => {
    localStorageMock.setItem('chartSettings', 'invalid json');

    const { result } = renderHook(() => useChartSettings());

    // Should fall back to default settings
    expect(result.current.settings).toEqual({
      showEMA12: true,
      showEMA26: true,
      showBollingerBands: true,
      showMACD: true,
      showRSI: true,
    });
  });
});
