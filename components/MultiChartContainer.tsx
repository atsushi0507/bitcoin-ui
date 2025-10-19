'use client';

import { useEffect, useRef, useMemo, useCallback } from 'react';
import { IChartApi, MouseEventParams, Time } from 'lightweight-charts';
import CandlestickChart from './CandlestickChart';
import MACDChart from './MACDChart';
import RSIChart from './RSIChart';
import { OHLCData, IndicatorData, BollingerBandsData, MACDData, ChartSettings } from '@/lib/types';

interface MultiChartContainerProps {
  ohlcData: OHLCData[];
  ema12?: IndicatorData[];
  ema26?: IndicatorData[];
  bollingerBands?: BollingerBandsData[];
  macdData?: MACDData[];
  rsiData?: IndicatorData[];
  settings: ChartSettings;
}

export default function MultiChartContainer({
  ohlcData,
  ema12,
  ema26,
  bollingerBands,
  macdData,
  rsiData,
  settings,
}: MultiChartContainerProps) {
  // チャートインスタンスへの参照
  const mainChartRef = useRef<IChartApi | null>(null);
  const macdChartRef = useRef<IChartApi | null>(null);
  const rsiChartRef = useRef<IChartApi | null>(null);
  
  // 同期処理中フラグ（無限ループ防止）
  const isSyncingRef = useRef(false);

  // チャートの表示状態を判定
  const showMACDChart = settings.showMACD && macdData && macdData.length > 0;
  const showRSIChart = settings.showRSI && rsiData && rsiData.length > 0;

  // チャート高さの動的配分を計算
  const chartHeights = useMemo(() => {
    if (showMACDChart && showRSIChart) {
      // すべて表示時: メイン60%、MACD20%、RSI20%
      return {
        main: '60%',
        macd: '20%',
        rsi: '20%',
      };
    } else if (showMACDChart && !showRSIChart) {
      // RSIのみ非表示: メイン70%、MACD30%
      return {
        main: '70%',
        macd: '30%',
        rsi: '0%',
      };
    } else if (!showMACDChart && showRSIChart) {
      // MACDのみ非表示: メイン70%、RSI30%
      return {
        main: '70%',
        macd: '0%',
        rsi: '30%',
      };
    } else {
      // 両方非表示: メイン100%
      return {
        main: '100%',
        macd: '0%',
        rsi: '0%',
      };
    }
  }, [showMACDChart, showRSIChart]);

  // チャート間の同期を設定
  useEffect(() => {
    const mainChart = mainChartRef.current;
    const macdChart = macdChartRef.current;
    const rsiChart = rsiChartRef.current;
    
    if (!mainChart) return;
    
    // 初期表示時に横軸を統一
    const charts = [mainChart, macdChart, rsiChart].filter((c): c is IChartApi => c !== null);
    
    // 少し待ってからfitContent()を実行し、timeScaleオプションを統一
    const initTimer = setTimeout(() => {
      // すべてのチャートで同じ timeScale オプションを適用
      charts.forEach((chart) => {
        chart.timeScale().applyOptions({
          rightOffset: 12,
          barSpacing: 6,
          borderVisible: false,
        });
      });
      
      // 横軸を統一
      charts.forEach((chart) => {
        chart.timeScale().fitContent();
      });
      
      // 最初のチャートの visible range を取得して、他のチャートに適用
      if (charts.length > 0) {
        const firstRange = charts[0].timeScale().getVisibleLogicalRange();
        if (firstRange) {
          charts.forEach((chart, index) => {
            if (index > 0) {
              chart.timeScale().setVisibleLogicalRange(firstRange);
            }
          });
        }
      }
    }, 200);
    
    // タイムスケール同期のハンドラー
    const syncTimeScale = (sourceChart: IChartApi) => {
      return () => {
        if (isSyncingRef.current) return;
        
        isSyncingRef.current = true;
        
        const sourceTimeScale = sourceChart.timeScale();
        const visibleRange = sourceTimeScale.getVisibleLogicalRange();
        
        if (visibleRange) {
          charts.forEach((chart) => {
            if (chart !== sourceChart) {
              chart.timeScale().setVisibleLogicalRange(visibleRange);
            }
          });
        }
        
        // 次のフレームでフラグをリセット
        requestAnimationFrame(() => {
          isSyncingRef.current = false;
        });
      };
    };
    
    // 各チャートにイベントリスナーを設定
    const unsubscribers: (() => void)[] = [];
    
    charts.forEach((chart) => {
      const handler = syncTimeScale(chart);
      chart.timeScale().subscribeVisibleLogicalRangeChange(handler);
      unsubscribers.push(() => {
        chart.timeScale().unsubscribeVisibleLogicalRangeChange(handler);
      });
    });
    
    // クリーンアップ
    return () => {
      clearTimeout(initTimer);
      unsubscribers.forEach((unsub) => unsub());
    };
  }, [mainChartRef.current, macdChartRef.current, rsiChartRef.current, showMACDChart, showRSIChart]);

  // チャートインスタンスを受け取るコールバック
  const handleMainChartReady = useCallback((chart: IChartApi | null) => {
    mainChartRef.current = chart;
  }, []);

  const handleMACDChartReady = useCallback((chart: IChartApi | null) => {
    macdChartRef.current = chart;
  }, []);

  const handleRSIChartReady = useCallback((chart: IChartApi | null) => {
    rsiChartRef.current = chart;
  }, []);

  // クロスヘアイベントハンドラー（現時点では実装なし）
  const handleCrosshairMove = useCallback((sourceChart: IChartApi, param: MouseEventParams) => {
    // クロスヘア同期は lightweight-charts の制限により実装が困難
    // 将来的な実装のためにプロップスは残す
  }, []);

  return (
    <div className="w-full h-full flex flex-col">
      {/* メインチャート（ローソク足） */}
      <div
        className="w-full chart-container"
        style={{ height: chartHeights.main }}
      >
        <CandlestickChart
          data={ohlcData}
          ema12={ema12}
          ema26={ema26}
          bollingerBands={bollingerBands}
          settings={settings}
          onChartReady={handleMainChartReady}
          onCrosshairMove={handleCrosshairMove}
        />
      </div>

      {/* MACDチャート */}
      {showMACDChart && (
        <div
          className="w-full border-t-2 border-gray-200 chart-container"
          style={{ height: chartHeights.macd }}
        >
          <MACDChart 
            data={macdData!} 
            onChartReady={handleMACDChartReady}
            onCrosshairMove={handleCrosshairMove}
          />
        </div>
      )}

      {/* RSIチャート */}
      {showRSIChart && (
        <div
          className="w-full border-t-2 border-gray-200 chart-container"
          style={{ height: chartHeights.rsi }}
        >
          <RSIChart 
            data={rsiData!} 
            onChartReady={handleRSIChartReady}
            onCrosshairMove={handleCrosshairMove}
          />
        </div>
      )}
    </div>
  );
}
