import { OHLCData, MACDData } from '../types';
import { calculateEMA } from './ema';

/**
 * MACDを計算
 * @param data OHLCデータ配列
 * @param fastPeriod 短期EMA期間（デフォルト12）
 * @param slowPeriod 長期EMA期間（デフォルト26）
 * @param signalPeriod シグナル期間（デフォルト9）
 * @returns MACDData配列
 */
export function calculateMACD(
  data: OHLCData[],
  fastPeriod: number = 12,
  slowPeriod: number = 26,
  signalPeriod: number = 9
): MACDData[] {
  // データ不足時は空配列を返す
  // MACD計算には最低でもslowPeriod + signalPeriod - 1のデータが必要
  const minDataPoints = slowPeriod + signalPeriod - 1;
  if (!data || data.length < minDataPoints) {
    return [];
  }

  // 1. EMA12を計算
  const ema12 = calculateEMA(data, fastPeriod);
  
  // 2. EMA26を計算
  const ema26 = calculateEMA(data, slowPeriod);
  
  // EMA26の方が遅いので、EMA26の長さに合わせる
  if (ema12.length === 0 || ema26.length === 0) {
    return [];
  }
  
  // 3. MACD = EMA12 - EMA26
  // EMA12とEMA26のタイムスタンプを合わせる必要がある
  const macdLine: { time: number; value: number }[] = [];
  
  // EMA26の開始インデックスを見つける
  const ema26StartTime = ema26[0].time;
  const ema12StartIndex = ema12.findIndex(e => e.time === ema26StartTime);
  
  if (ema12StartIndex === -1) {
    return [];
  }
  
  // MACDラインを計算
  for (let i = 0; i < ema26.length; i++) {
    const ema12Index = ema12StartIndex + i;
    if (ema12Index >= ema12.length) break;
    
    macdLine.push({
      time: ema26[i].time,
      value: ema12[ema12Index].value - ema26[i].value,
    });
  }
  
  // 4. Signal = MACDの9期間EMA
  // MACDラインをOHLCData形式に変換してEMA計算に渡す
  const macdAsOHLC: OHLCData[] = macdLine.map(m => ({
    time: m.time,
    open: m.value,
    high: m.value,
    low: m.value,
    close: m.value,
  }));
  
  const signalLine = calculateEMA(macdAsOHLC, signalPeriod);
  
  if (signalLine.length === 0) {
    return [];
  }
  
  // 5. Histogram = MACD - Signal
  // シグナルラインの開始時刻を見つける
  const signalStartTime = signalLine[0].time;
  const macdStartIndex = macdLine.findIndex(m => m.time === signalStartTime);
  
  if (macdStartIndex === -1) {
    return [];
  }
  
  const result: MACDData[] = [];
  
  for (let i = 0; i < signalLine.length; i++) {
    const macdIndex = macdStartIndex + i;
    if (macdIndex >= macdLine.length) break;
    
    const macdValue = macdLine[macdIndex].value;
    const signalValue = signalLine[i].value;
    
    result.push({
      time: signalLine[i].time,
      macd: macdValue,
      signal: signalValue,
      histogram: macdValue - signalValue,
    });
  }
  
  return result;
}
