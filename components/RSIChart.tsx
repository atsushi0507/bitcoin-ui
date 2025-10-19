'use client';

import { useEffect, useRef } from 'react';
import { createChart, IChartApi, ISeriesApi, LineData, MouseEventParams } from 'lightweight-charts';
import { IndicatorData } from '@/lib/types';

interface RSIChartProps {
  data: IndicatorData[];
  onChartReady?: (chart: IChartApi | null) => void;
  onCrosshairMove?: (chart: IChartApi, param: MouseEventParams) => void;
}

export default function RSIChart({ data, onChartReady, onCrosshairMove }: RSIChartProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const rsiSeriesRef = useRef<ISeriesApi<'Line'> | null>(null);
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

    // RSIラインシリーズを追加
    const rsiSeries = chart.addLineSeries({
      color: '#9C27B0', // 紫
      lineWidth: 2,
      title: 'RSI',
    });

    rsiSeriesRef.current = rsiSeries;

    // 70ライン（買われすぎ）を追加
    rsiSeries.createPriceLine({
      price: 70,
      color: '#F44336', // 赤
      lineWidth: 1,
      lineStyle: 2, // dashed
      axisLabelVisible: true,
      title: '買われすぎ',
    });

    // 50ライン（中央値）を追加
    rsiSeries.createPriceLine({
      price: 50,
      color: '#999', // グレー
      lineWidth: 1,
      lineStyle: 2, // dashed
      axisLabelVisible: true,
      title: '中央値',
    });

    // 30ライン（売られすぎ）を追加
    rsiSeries.createPriceLine({
      price: 30,
      color: '#4CAF50', // 緑
      lineWidth: 1,
      lineStyle: 2, // dashed
      axisLabelVisible: true,
      title: '売られすぎ',
    });

    // Y軸の範囲を0-100に固定
    chart.priceScale('right').applyOptions({
      scaleMargins: {
        top: 0.1,
        bottom: 0.1,
      },
      autoScale: false,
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
      rsiSeriesRef.current = null;
    };
  }, [onChartReady]);

  // RSIデータを更新
  useEffect(() => {
    if (!rsiSeriesRef.current || !data.length) return;

    // RSIラインデータ
    const rsiLineData: LineData[] = data.map((d) => ({
      time: d.time as any,
      value: d.value,
    }));

    rsiSeriesRef.current.setData(rsiLineData);

    // データ設定後にY軸の範囲を0-100に設定
    if (chartRef.current) {
      rsiSeriesRef.current.applyOptions({
        autoscaleInfoProvider: () => ({
          priceRange: {
            minValue: 0,
            maxValue: 100,
          },
        }),
      });
    }
  }, [data]);

  return (
    <div
      ref={chartContainerRef}
      className="w-full h-full"
      role="img"
      aria-label="RSI指標チャート"
    />
  );
}
