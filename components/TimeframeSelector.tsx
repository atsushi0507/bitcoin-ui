'use client';

import { memo } from 'react';
import { Timeframe } from '@/lib/types';

interface TimeframeSelectorProps {
  currentTimeframe: Timeframe;
  onTimeframeChange: (timeframe: Timeframe) => void;
}

const TIMEFRAMES: Timeframe[] = ['1min', '5min', '15min', '30min', '1h', '4h', '1d'];

const TIMEFRAME_LABELS: Record<Timeframe, string> = {
  '1min': '1分',
  '5min': '5分',
  '15min': '15分',
  '30min': '30分',
  '1h': '1時間',
  '4h': '4時間',
  '1d': '1日',
};

function TimeframeSelector({
  currentTimeframe,
  onTimeframeChange,
}: TimeframeSelectorProps) {
  return (
    <div
      className="flex flex-wrap gap-1.5 md:gap-2"
      role="group"
      aria-label="時間足セレクター"
    >
      {TIMEFRAMES.map((timeframe) => {
        const isSelected = currentTimeframe === timeframe;
        return (
          <button
            key={timeframe}
            onClick={() => onTimeframeChange(timeframe)}
            className={`
              px-3 py-2 md:px-4 md:py-2 rounded-lg font-semibold text-xs md:text-sm
              transition-all duration-200 ease-in-out
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1
              min-w-[60px] md:min-w-[70px]
              ${
                isSelected
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg transform scale-105'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:border-gray-400 hover:shadow-md active:scale-95'
              }
            `}
            aria-pressed={isSelected}
            aria-label={`${TIMEFRAME_LABELS[timeframe]}足に切り替え`}
          >
            {TIMEFRAME_LABELS[timeframe]}
          </button>
        );
      })}
    </div>
  );
}

// React.memoでコンポーネントをメモ化（パフォーマンス最適化）
export default memo(TimeframeSelector);
