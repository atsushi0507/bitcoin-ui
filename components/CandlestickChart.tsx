'use client';

import { useEffect, useRef } from 'react';
import { createChart, IChartApi, ISeriesApi, CandlestickData, LineData, MouseEventParams } from 'lightweight-charts';
import { OHLCData, IndicatorData, BollingerBandsData, ChartSettings } from '@/lib/types';

interface CandlestickChartProps {
  data: OHLCData[];
  ema12?: IndicatorData[];
  ema26?: IndicatorData[];
  bollingerBands?: BollingerBandsData[];
  settings: ChartSettings;
  onChartReady?: (chart: IChartApi | null) => void;
  onCrosshairMove?: (chart: IChartApi, param: MouseEventParams) => void;
}

export default function CandlestickChart({
  data,
  ema12,
  ema26,
  bollingerBands,
  settings,
  onChartReady,
  onCrosshairMove,
}: CandlestickChartProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candlestickSeriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null);
  const ema12SeriesRef = useRef<ISeriesApi<'Line'> | null>(null);
  const ema26SeriesRef = useRef<ISeriesApi<'Line'> | null>(null);
  const bbUpperSeriesRef = useRef<ISeriesApi<'Line'> | null>(null);
  const bbMiddleSeriesRef = useRef<ISeriesApi<'Line'> | null>(null);
  const bbLowerSeriesRef = useRef<ISeriesApi<'Line'> | null>(null);
  const bbAreaSeriesRef = useRef<ISeriesApi<'Area'> | null>(null);
  const resizeObserverRef = useRef<ResizeObserver | null>(null);

  // チャート初期化
  useEffect(() => {
    if (!chartContainerRef.current) return;

    // チャートインスタンスを作成
    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { color: '#ffffff' },
        textColor: '#333',
      },
      grid: {
        vertLines: { color: '#e1e1e1' },
        horzLines: { color: '#e1e1e1' },
      },
      timeScale: {
        timeVisible: true,
        secondsVisible: false,
        borderVisible: false,
        rightOffset: 12,
        barSpacing: 6,
      },
      localization: {
        locale: 'ja-JP',
      },
      width: chartContainerRef.current.clientWidth,
      height: chartContainerRef.current.clientHeight,
    });

    chartRef.current = chart;

    // チャートインスタンスを親に通知
    if (onChartReady) {
      onChartReady(chart);
    }

    // クロスヘアイベントをリッスン
    if (onCrosshairMove) {
      chart.subscribeCrosshairMove((param) => {
        onCrosshairMove(chart, param);
      });
    }

    // ローソク足シリーズを追加
    const candlestickSeries = chart.addCandlestickSeries({
      upColor: '#26a69a',      // 上昇: 緑
      downColor: '#ef5350',    // 下降: 赤
      borderVisible: false,
      wickUpColor: '#26a69a',
      wickDownColor: '#ef5350',
    });

    candlestickSeriesRef.current = candlestickSeries;

    // ResizeObserverでレスポンシブ対応
    let resizeTimeout: NodeJS.Timeout;
    const resizeObserver = new ResizeObserver((entries) => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        const { width, height } = entries[0].contentRect;
        chart.applyOptions({ width, height });
      }, 250); // debounce 250ms
    });

    resizeObserver.observe(chartContainerRef.current);
    resizeObserverRef.current = resizeObserver;

    // クリーンアップ
    return () => {
      clearTimeout(resizeTimeout);
      if (resizeObserverRef.current && chartContainerRef.current) {
        resizeObserverRef.current.unobserve(chartContainerRef.current);
      }
      if (onChartReady) {
        onChartReady(null);
      }
      chart.remove();
      chartRef.current = null;
      candlestickSeriesRef.current = null;
      ema12SeriesRef.current = null;
      ema26SeriesRef.current = null;
      bbUpperSeriesRef.current = null;
      bbMiddleSeriesRef.current = null;
      bbLowerSeriesRef.current = null;
      bbAreaSeriesRef.current = null;
    };
  }, [onChartReady]);

  // ローソク足データを更新
  useEffect(() => {
    if (!candlestickSeriesRef.current || !data.length) return;

    const candlestickData: CandlestickData[] = data.map((d) => ({
      time: d.time as any,
      open: d.open,
      high: d.high,
      low: d.low,
      close: d.close,
    }));

    candlestickSeriesRef.current.setData(candlestickData);
  }, [data]);

  // EMA12の表示/非表示
  useEffect(() => {
    if (!chartRef.current) return;

    if (settings.showEMA12 && ema12 && ema12.length > 0) {
      // EMA12シリーズを追加または更新
      if (!ema12SeriesRef.current) {
        ema12SeriesRef.current = chartRef.current.addLineSeries({
          color: '#2196F3', // 青
          lineWidth: 2,
          title: 'EMA12',
        });
      }

      const lineData: LineData[] = ema12.map((d) => ({
        time: d.time as any,
        value: d.value,
      }));

      ema12SeriesRef.current.setData(lineData);
    } else if (ema12SeriesRef.current) {
      // EMA12シリーズを削除
      chartRef.current.removeSeries(ema12SeriesRef.current);
      ema12SeriesRef.current = null;
    }
  }, [settings.showEMA12, ema12]);

  // EMA26の表示/非表示
  useEffect(() => {
    if (!chartRef.current) return;

    if (settings.showEMA26 && ema26 && ema26.length > 0) {
      // EMA26シリーズを追加または更新
      if (!ema26SeriesRef.current) {
        ema26SeriesRef.current = chartRef.current.addLineSeries({
          color: '#FF9800', // オレンジ
          lineWidth: 2,
          title: 'EMA26',
        });
      }

      const lineData: LineData[] = ema26.map((d) => ({
        time: d.time as any,
        value: d.value,
      }));

      ema26SeriesRef.current.setData(lineData);
    } else if (ema26SeriesRef.current) {
      // EMA26シリーズを削除
      chartRef.current.removeSeries(ema26SeriesRef.current);
      ema26SeriesRef.current = null;
    }
  }, [settings.showEMA26, ema26]);

  // ボリンジャーバンドの表示/非表示
  useEffect(() => {
    if (!chartRef.current) return;

    if (settings.showBollingerBands && bollingerBands && bollingerBands.length > 0) {
      // ボリンジャーバンドシリーズを追加または更新
      
      // 上部バンド
      if (!bbUpperSeriesRef.current) {
        bbUpperSeriesRef.current = chartRef.current.addLineSeries({
          color: '#BDBDBD', // ライトグレー
          lineWidth: 1,
          title: 'BB Upper',
        });
      }

      // 中央線
      if (!bbMiddleSeriesRef.current) {
        bbMiddleSeriesRef.current = chartRef.current.addLineSeries({
          color: '#9E9E9E', // グレー
          lineWidth: 1,
          title: 'BB Middle',
        });
      }

      // 下部バンド
      if (!bbLowerSeriesRef.current) {
        bbLowerSeriesRef.current = chartRef.current.addLineSeries({
          color: '#BDBDBD', // ライトグレー
          lineWidth: 1,
          title: 'BB Lower',
        });
      }

      // エリア（塗りつぶし）
      if (!bbAreaSeriesRef.current) {
        bbAreaSeriesRef.current = chartRef.current.addAreaSeries({
          topColor: 'rgba(189, 189, 189, 0.2)',
          bottomColor: 'rgba(189, 189, 189, 0.05)',
          lineColor: 'transparent',
        });
      }

      const upperData: LineData[] = bollingerBands.map((d) => ({
        time: d.time as any,
        value: d.upper,
      }));

      const middleData: LineData[] = bollingerBands.map((d) => ({
        time: d.time as any,
        value: d.middle,
      }));

      const lowerData: LineData[] = bollingerBands.map((d) => ({
        time: d.time as any,
        value: d.lower,
      }));

      // エリアは上部バンドのデータを使用
      const areaData: LineData[] = bollingerBands.map((d) => ({
        time: d.time as any,
        value: d.upper,
      }));

      bbUpperSeriesRef.current.setData(upperData);
      bbMiddleSeriesRef.current.setData(middleData);
      bbLowerSeriesRef.current.setData(lowerData);
      bbAreaSeriesRef.current.setData(areaData);
    } else {
      // ボリンジャーバンドシリーズを削除
      if (bbUpperSeriesRef.current) {
        chartRef.current.removeSeries(bbUpperSeriesRef.current);
        bbUpperSeriesRef.current = null;
      }
      if (bbMiddleSeriesRef.current) {
        chartRef.current.removeSeries(bbMiddleSeriesRef.current);
        bbMiddleSeriesRef.current = null;
      }
      if (bbLowerSeriesRef.current) {
        chartRef.current.removeSeries(bbLowerSeriesRef.current);
        bbLowerSeriesRef.current = null;
      }
      if (bbAreaSeriesRef.current) {
        chartRef.current.removeSeries(bbAreaSeriesRef.current);
        bbAreaSeriesRef.current = null;
      }
    }
  }, [settings.showBollingerBands, bollingerBands]);

  return (
    <div
      ref={chartContainerRef}
      className="w-full h-full"
      role="img"
      aria-label="Bitcoin ローソク足チャート"
    />
  );
}
