import { useState, useEffect } from 'react';
import { ChartSettings } from '@/lib/types';

const STORAGE_KEY = 'chartSettings';

const DEFAULT_SETTINGS: ChartSettings = {
  showEMA12: true,
  showEMA26: true,
  showBollingerBands: true,
  showMACD: true,
  showRSI: true,
};

/**
 * チャート設定を管理するカスタムフック
 * ローカルストレージに設定を永続化
 */
export function useChartSettings() {
  const [settings, setSettings] = useState<ChartSettings>(DEFAULT_SETTINGS);

  // 初回マウント時にローカルストレージから設定を読み込み
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ChartSettings;
        setSettings(parsed);
      }
    } catch (error) {
      console.error('Failed to load settings from localStorage:', error);
      // エラー時はデフォルト設定を使用
    }
  }, []);

  // 設定変更時にローカルストレージに保存
  const updateSettings = (newSettings: Partial<ChartSettings>) => {
    try {
      const updated = { ...settings, ...newSettings };
      setSettings(updated);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error('Failed to save settings to localStorage:', error);
    }
  };

  return { settings, updateSettings };
}
