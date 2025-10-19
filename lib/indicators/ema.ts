import { OHLCData, IndicatorData } from '../types';

/**
 * EMA（指数移動平均）を計算
 * @param data OHLCデータ配列
 * @param period 期間（12または26）
 * @returns IndicatorData配列
 */
export function calculateEMA(
  data: OHLCData[],
  period: number
): IndicatorData[] {
  // データ不足時は空配列を返す
  if (!data || data.length < period) {
    return [];
  }

  const result: IndicatorData[] = [];
  
  // 乗数 = 2 / (period + 1)
  const multiplier = 2 / (period + 1);
  
  // 最初のSMA（単純移動平均）を計算
  let sum = 0;
  for (let i = 0; i < period; i++) {
    sum += data[i].close;
  }
  const initialSMA = sum / period;
  
  // 最初のEMA値を追加
  result.push({
    time: data[period - 1].time,
    value: initialSMA,
  });
  
  // それ以降はEMA公式を適用
  // EMA = (close - previousEMA) * multiplier + previousEMA
  let previousEMA = initialSMA;
  
  for (let i = period; i < data.length; i++) {
    const currentClose = data[i].close;
    const currentEMA = (currentClose - previousEMA) * multiplier + previousEMA;
    
    result.push({
      time: data[i].time,
      value: currentEMA,
    });
    
    previousEMA = currentEMA;
  }
  
  return result;
}
