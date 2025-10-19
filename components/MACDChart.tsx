'use client';

import { useEffect, useRef } from 'react';
import { createChart, IChartApi, ISeriesApi, LineData, HistogramData, MouseEventParams } from 'lightweight-charts';
import { MACDData } from '@/lib/types';

interface MACDChartProps {
  data: MACDData[];
  onChartReady?: (chart: IChartApi | null) => void;
  onCrosshairMove?: (chart: IChartApi, param: MouseEventParams) => void;
}

export default function MACDChart({ data, onChartReady, onCrosshairMove }: MACDChartProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const macdSeriesRef = useRef<ISeriesApi<'Line'> | null>(null);
  const signalSeriesRef = useRef<ISeriesApi<'Line'> | null>(null);
  const histogramSeriesRef = useRef<ISeriesApi<'Histogram'> | null>(null);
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

    // ヒストグラムシリーズを追加（最初に追加して背景に配置）
    const histogramSeries = chart.addHistogramSeries({
      priceFormat: {
        type: 'price',
        precision: 2,
        minMove: 0.01,
      },
    });

    histogramSeriesRef.current = histogramSeries;

    // MACDラインシリーズを追加
    const macdSeries = chart.addLineSeries({
      color: '#2196F3', // 青
      lineWidth: 2,
      title: 'MACD',
    });

    macdSeriesRef.current = macdSeries;

    // シグナルラインシリーズを追加
    const signalSeries = chart.addLineSeries({
      color: '#F44336', // 赤
      lineWidth: 2,
      title: 'Signal',
    });

    signalSeriesRef.current = signalSeries;

    // ゼロラインを追加
    macdSeries.createPriceLine({
      price: 0,
      color: '#999',
      lineWidth: 1,
      lineStyle: 2, // dashed
      axisLabelVisible: false,
    });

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
      macdSeriesRef.current = null;
      signalSeriesRef.current = null;
      histogramSeriesRef.current = null;
    };
  }, [onChartReady]);

  // MACDデータを更新
  useEffect(() => {
    if (!macdSeriesRef.current || !signalSeriesRef.current || !histogramSeriesRef.current || !data.length) return;

    // MACDラインデータ
    const macdLineData: LineData[] = data.map((d) => ({
      time: d.time as any,
      value: d.macd,
    }));

    // シグナルラインデータ
    const signalLineData: LineData[] = data.map((d) => ({
      time: d.time as any,
      value: d.signal,
    }));

    // ヒストグラムデータ（正の値は緑、負の値は赤）
    const histogramData: HistogramData[] = data.map((d) => ({
      time: d.time as any,
      value: d.histogram,
      color: d.histogram >= 0 ? '#26a69a' : '#ef5350', // 正: 緑、負: 赤
    }));

    macdSeriesRef.current.setData(macdLineData);
    signalSeriesRef.current.setData(signalLineData);
    histogramSeriesRef.current.setData(histogramData);
  }, [data]);

  return (
    <div
      ref={chartContainerRef}
      className="w-full h-full"
      role="img"
      aria-label="MACD指標チャート"
    />
  );
}
