'use client';

import { useEffect, useRef, memo } from 'react';
import { createChart, IChartApi, ISeriesApi, LineData, Time } from 'lightweight-charts';
import { ChartData, Timeframe } from '@/lib/types';

interface BitcoinChartProps {
  data: ChartData[];
  timeframe: Timeframe;
}

function BitcoinChart({ data, timeframe }: BitcoinChartProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<'Line'> | null>(null);

  // Initialize chart and set data
  useEffect(() => {
    if (!chartContainerRef.current) return;

    // Create chart instance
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
      },
      localization: {
        locale: 'ja-JP',
      },
      width: chartContainerRef.current.clientWidth,
      height: chartContainerRef.current.clientHeight,
    });

    chartRef.current = chart;

    // Create line series
    const lineSeries = chart.addLineSeries({
      color: '#2962FF',
      lineWidth: 2,
    });

    seriesRef.current = lineSeries;

    // Set data
    const chartData: LineData<Time>[] = data.map(d => ({
      time: d.time as Time,
      value: d.value,
    }));
    lineSeries.setData(chartData);

    // Fit content
    chart.timeScale().fitContent();

    // Cleanup
    return () => {
      chart.remove();
      chartRef.current = null;
      seriesRef.current = null;
    };
  }, [data]);

  // Handle responsive resize with debounce
  useEffect(() => {
    if (!chartContainerRef.current || !chartRef.current) return;

    let resizeTimeout: NodeJS.Timeout;

    const handleResize = (entries: ResizeObserverEntry[]) => {
      if (!entries.length || !chartRef.current) return;

      // Debounce resize handling
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        const { width, height } = entries[0].contentRect;
        chartRef.current?.applyOptions({
          width,
          height,
        });
      }, 250);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(chartContainerRef.current);

    return () => {
      clearTimeout(resizeTimeout);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={chartContainerRef}
      role="img"
      aria-label={`Bitcoin価格チャート - ${timeframe}時間足`}
      aria-describedby="chart-description"
      className="w-full h-[60vh] md:h-[80vh] rounded-lg shadow-sm border border-gray-200"
    >
      <span id="chart-description" className="sr-only">
        インタラクティブなBitcoin価格チャート。マウスホイールでズーム、ドラッグでパン操作が可能です。
      </span>
    </div>
  );
}

// React.memoでコンポーネントをメモ化（パフォーマンス最適化）
export default memo(BitcoinChart);
