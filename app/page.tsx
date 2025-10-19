'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import type { CandleData, Timeframe } from '@/lib/types';
import { loadCSVData } from '@/lib/csvParser';
import { aggregateTimeframe } from '@/lib/timeframeAggregator';
import { useChartSettings } from '@/hooks/useChartSettings';
import { calculateEMA } from '@/lib/indicators/ema';
import { calculateBollingerBands } from '@/lib/indicators/bollingerBands';
import { calculateMACD } from '@/lib/indicators/macd';
import { calculateRSI } from '@/lib/indicators/rsi';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorDisplay from '@/components/ErrorDisplay';
import TimeframeSelector from '@/components/TimeframeSelector';
import SettingsPanel from '@/components/SettingsPanel';
import MultiChartContainer from '@/components/MultiChartContainer';

export default function Home() {
  const [rawData, setRawData] = useState<CandleData[] | null>(null);
  const [timeframe, setTimeframe] = useState<Timeframe>('1min');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  
  // 設定管理フック
  const { settings, updateSettings } = useChartSettings();

  // 初回マウント時にCSVデータを読み込む
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await loadCSVData('/data/bitFlyerFX_BTC_JPY.csv');
        setRawData(data);
      } catch (err) {
        const errorMessage = err instanceof Error
          ? err.message
          : 'データの読み込みに失敗しました';
        setError(errorMessage);
        console.error('Data loading error:', err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // 時間足集計結果をメモ化（パフォーマンス最適化）
  const ohlcData = useMemo(() => {
    if (!rawData) return null;

    try {
      return aggregateTimeframe(rawData, timeframe);
    } catch (err) {
      const errorMessage = err instanceof Error
        ? err.message
        : 'データの集計に失敗しました';
      setError(errorMessage);
      console.error('Data aggregation error:', err);
      return null;
    }
  }, [rawData, timeframe]);

  // EMA12の計算（設定に応じて計算）
  const ema12Data = useMemo(() => {
    if (!ohlcData || !settings.showEMA12) return undefined;
    
    try {
      const result = calculateEMA(ohlcData, 12);
      return result.length > 0 ? result : undefined;
    } catch (err) {
      console.error('EMA12 calculation error:', err);
      return undefined;
    }
  }, [ohlcData, settings.showEMA12]);

  // EMA26の計算（設定に応じて計算）
  const ema26Data = useMemo(() => {
    if (!ohlcData || !settings.showEMA26) return undefined;
    
    try {
      const result = calculateEMA(ohlcData, 26);
      return result.length > 0 ? result : undefined;
    } catch (err) {
      console.error('EMA26 calculation error:', err);
      return undefined;
    }
  }, [ohlcData, settings.showEMA26]);

  // ボリンジャーバンドの計算（設定に応じて計算）
  const bollingerBandsData = useMemo(() => {
    if (!ohlcData || !settings.showBollingerBands) return undefined;
    
    try {
      const result = calculateBollingerBands(ohlcData, 20, 2);
      return result.length > 0 ? result : undefined;
    } catch (err) {
      console.error('Bollinger Bands calculation error:', err);
      return undefined;
    }
  }, [ohlcData, settings.showBollingerBands]);

  // MACDの計算（設定に応じて計算）
  const macdData = useMemo(() => {
    if (!ohlcData || !settings.showMACD) return undefined;
    
    try {
      const result = calculateMACD(ohlcData, 12, 26, 9);
      return result.length > 0 ? result : undefined;
    } catch (err) {
      console.error('MACD calculation error:', err);
      return undefined;
    }
  }, [ohlcData, settings.showMACD]);

  // RSIの計算（設定に応じて計算）
  const rsiData = useMemo(() => {
    if (!ohlcData || !settings.showRSI) return undefined;
    
    try {
      const result = calculateRSI(ohlcData, 14);
      return result.length > 0 ? result : undefined;
    } catch (err) {
      console.error('RSI calculation error:', err);
      return undefined;
    }
  }, [ohlcData, settings.showRSI]);

  // 再試行ハンドラー（メモ化）
  const handleRetry = useCallback(() => {
    setError(null);
    setLoading(true);
    window.location.reload();
  }, []);

  return (
    <main className="h-screen w-screen bg-gray-50 md:overflow-hidden overflow-y-auto">
      {/* ローディング表示 */}
      {loading && <LoadingSpinner message="データを読み込んでいます..." />}

      {/* エラー表示 */}
      {error && !loading && <ErrorDisplay message={error} onRetry={handleRetry} />}

      {/* チャート表示 */}
      {!loading && !error && ohlcData && (
        <div className="flex flex-col h-full md:h-screen">
          {/* ヘッダー: タイトル、時間足セレクター、設定ボタン */}
          <header className="sticky top-0 z-10 flex-shrink-0 px-3 py-3 md:px-6 md:py-4 bg-white border-b border-gray-200 shadow-sm">
            {/* デスクトップレイアウト: 1行 */}
            <div className="hidden md:flex items-center justify-between gap-4">
              <h1 className="text-xl font-bold text-gray-800">
                Bitcoin Chart Viewer
              </h1>
              
              <div className="flex-1 flex justify-center max-w-2xl">
                <TimeframeSelector
                  currentTimeframe={timeframe}
                  onTimeframeChange={setTimeframe}
                />
              </div>
              
              {/* 設定ボタン */}
              <button
                onClick={() => setIsSettingsOpen(true)}
                className="flex-shrink-0 p-2.5 rounded-lg hover:bg-gray-100 active:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label="チャート設定を開く"
                title="設定"
              >
                <svg
                  className="w-6 h-6 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </button>
            </div>

            {/* モバイルレイアウト: 2行 */}
            <div className="md:hidden space-y-3">
              {/* 1行目: タイトルと設定ボタン */}
              <div className="flex items-center justify-between">
                <h1 className="text-lg font-bold text-gray-800">
                  Bitcoin Chart Viewer
                </h1>
                
                {/* 設定ボタン（モバイル: 最低44x44px） */}
                <button
                  onClick={() => setIsSettingsOpen(true)}
                  className="flex-shrink-0 p-3 rounded-lg hover:bg-gray-100 active:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label="チャート設定を開く"
                  title="設定"
                >
                  <svg
                    className="w-5 h-5 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </button>
              </div>
              
              {/* 2行目: 時間足セレクター */}
              <div>
                <TimeframeSelector
                  currentTimeframe={timeframe}
                  onTimeframeChange={setTimeframe}
                />
              </div>
            </div>
          </header>

          {/* マルチチャートコンテナ */}
          <div className="flex-1 min-h-0 bg-white overflow-hidden">
            <MultiChartContainer
              ohlcData={ohlcData}
              ema12={ema12Data}
              ema26={ema26Data}
              bollingerBands={bollingerBandsData}
              macdData={macdData}
              rsiData={rsiData}
              settings={settings}
            />
          </div>
        </div>
      )}
      
      {/* 設定パネル */}
      <SettingsPanel
        settings={settings}
        onSettingsChange={updateSettings}
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
    </main>
  );
}
