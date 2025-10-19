import { OHLCData, IndicatorData } from '../types';

/**
 * RSI（相対力指数）を計算
 * @param data OHLCデータ配列
 * @param period 期間（デフォルト14）
 * @returns IndicatorData配列
 */
export function calculateRSI(
  data: OHLCData[],
  period: number = 14
): IndicatorData[] {
  // データ不足時は空配列を返す（最低でもperiod + 1個必要）
  if (!data || data.length < period + 1) {
    return [];
  }

  const result: IndicatorData[] = [];
  
  // 各期間の価格変動を計算
  const changes: number[] = [];
  for (let i = 1; i < data.length; i++) {
    changes.push(data[i].close - data[i - 1].close);
  }
  
  // 最初のperiod個の上昇幅と下降幅の平均を計算（SMA）
  let sumGain = 0;
  let sumLoss = 0;
  
  for (let i = 0; i < period; i++) {
    const change = changes[i];
    if (change > 0) {
      sumGain += change;
    } else {
      sumLoss += Math.abs(change);
    }
  }
  
  // 最初の平均値
  let avgGain = sumGain / period;
  let avgLoss = sumLoss / period;
  
  // 最初のRSI値を計算
  const firstRS = avgLoss === 0 ? 100 : avgGain / avgLoss;
  const firstRSI = 100 - (100 / (1 + firstRS));
  
  result.push({
    time: data[period].time,
    value: firstRSI,
  });
  
  // それ以降はWilder's Smoothing Methodで平均を計算
  // avgGain = (previousAvgGain * (period - 1) + currentGain) / period
  // avgLoss = (previousAvgLoss * (period - 1) + currentLoss) / period
  
  for (let i = period; i < changes.length; i++) {
    const change = changes[i];
    const currentGain = change > 0 ? change : 0;
    const currentLoss = change < 0 ? Math.abs(change) : 0;
    
    // Wilder's Smoothing Method
    avgGain = (avgGain * (period - 1) + currentGain) / period;
    avgLoss = (avgLoss * (period - 1) + currentLoss) / period;
    
    // RS（相対力）とRSI値を計算
    const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
    const rsi = 100 - (100 / (1 + rs));
    
    result.push({
      time: data[i + 1].time,
      value: rsi,
    });
  }
  
  return result;
}
