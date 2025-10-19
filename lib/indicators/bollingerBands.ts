import { OHLCData, BollingerBandsData } from '../types';

/**
 * ボリンジャーバンドを計算
 * @param data OHLCデータ配列
 * @param period 期間（デフォルト20）
 * @param stdDev 標準偏差の倍数（デフォルト2）
 * @returns BollingerBandsData配列
 */
export function calculateBollingerBands(
  data: OHLCData[],
  period: number = 20,
  stdDev: number = 2
): BollingerBandsData[] {
  // データ不足時は空配列を返す
  if (!data || data.length < period) {
    return [];
  }

  const result: BollingerBandsData[] = [];

  // スライディングウィンドウでSMAと標準偏差を計算
  for (let i = period - 1; i < data.length; i++) {
    // 現在のウィンドウのclose価格を取得
    const window: number[] = [];
    for (let j = i - period + 1; j <= i; j++) {
      window.push(data[j].close);
    }

    // SMA（中央線）を計算
    const sum = window.reduce((acc, val) => acc + val, 0);
    const sma = sum / period;

    // 標準偏差を計算
    const squaredDiffs = window.map(val => Math.pow(val - sma, 2));
    const variance = squaredDiffs.reduce((acc, val) => acc + val, 0) / period;
    const standardDeviation = Math.sqrt(variance);

    // 上部バンド = SMA + (stdDev * 標準偏差)
    const upper = sma + (stdDev * standardDeviation);
    
    // 下部バンド = SMA - (stdDev * 標準偏差)
    const lower = sma - (stdDev * standardDeviation);

    result.push({
      time: data[i].time,
      upper,
      middle: sma,
      lower,
    });
  }

  return result;
}
