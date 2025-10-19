import { CandleData, OHLCData, Timeframe, TIMEFRAME_SECONDS, ChartData } from './types';

/**
 * 1分足データを指定された時間足に再集計
 * OHLCData形式で返却し、チャート描画時にChartDataに変換する
 * 
 * @param data - 1分足のCandleDataの配列
 * @param timeframe - 集計する時間足
 * @returns OHLCData形式の配列
 */
export function aggregateTimeframe(
  data: CandleData[],
  timeframe: Timeframe
): OHLCData[] {
  if (data.length === 0) {
    return [];
  }

  const timeframeSeconds = TIMEFRAME_SECONDS[timeframe];
  
  // データを時間足ごとにグループ化
  const groups = new Map<number, CandleData[]>();
  
  for (const candle of data) {
    // バケット（時間足の開始時刻）を計算
    const bucket = Math.floor(candle.timestamp / timeframeSeconds) * timeframeSeconds;
    
    if (!groups.has(bucket)) {
      groups.set(bucket, []);
    }
    groups.get(bucket)!.push(candle);
  }
  
  // グループをソートされた配列に変換
  const sortedBuckets = Array.from(groups.keys()).sort((a, b) => a - b);
  
  const result: OHLCData[] = [];
  
  for (const bucket of sortedBuckets) {
    const candles = groups.get(bucket)!;
    
    if (candles.length === 0) continue;
    
    // OHLC計算（次のサブタスクで実装）
    const ohlc = calculateOHLC(candles, bucket);
    result.push(ohlc);
  }
  
  return result;
}

/**
 * キャンドルグループからOHLCを計算
 * 
 * @param candles - 同じ時間足内のキャンドル配列
 * @param time - 時間足の開始時刻（UNIX秒）
 * @returns OHLCData
 */
function calculateOHLC(candles: CandleData[], time: number): OHLCData {
  // タイムスタンプでソート（念のため）
  const sorted = [...candles].sort((a, b) => a.timestamp - b.timestamp);
  
  // Open: 最初のキャンドルの始値
  const open = sorted[0].open;
  
  // Close: 最後のキャンドルの終値
  const close = sorted[sorted.length - 1].close;
  
  // High: 全キャンドルの高値の最大値
  const high = Math.max(...sorted.map(c => c.high));
  
  // Low: 全キャンドルの安値の最小値
  const low = Math.min(...sorted.map(c => c.low));
  
  // Volume: volumeFrom + volumeTo の合計
  const volume = sorted.reduce((sum, c) => sum + c.volumeFrom + c.volumeTo, 0);
  
  return {
    time,
    open,
    high,
    low,
    close,
    volume,
  };
}

/**
 * OHLCDataをChartData（ラインチャート用）に変換
 * 
 * @param ohlcData - OHLCDataの配列
 * @returns ChartData形式の配列（close価格のみ）
 */
export function ohlcToChartData(ohlcData: OHLCData[]): ChartData[] {
  return ohlcData.map(d => ({
    time: d.time,
    value: d.close,
  }));
}
