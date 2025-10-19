/**
 * CSVファイルの1行を表す型
 */
export interface CandleData {
  timestamp: number;        // UNIX timestamp (秒)
  open: number;            // 始値
  high: number;            // 高値
  low: number;             // 安値
  close: number;           // 終値
  volumeFrom: number;      // 出来高（BTC）
  volumeTo: number;        // 出来高（JPY）
}

/**
 * lightweight-charts用のラインチャートデータ型
 */
export interface ChartData {
  time: number;            // UNIX timestamp (秒)
  value: number;           // 価格（close）
}

/**
 * OHLC形式のチャートデータ（将来のローソク足表示用）
 */
export interface OHLCData {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number;         // 出来高（オプショナル）
}

/**
 * サポートする時間足
 */
export type Timeframe = '1min' | '5min' | '15min' | '30min' | '1h' | '4h' | '1d';

/**
 * 時間足の秒数マッピング
 */
export const TIMEFRAME_SECONDS: Record<Timeframe, number> = {
  '1min': 60,
  '5min': 300,
  '15min': 900,
  '30min': 1800,
  '1h': 3600,
  '4h': 14400,
  '1d': 86400,
};

/**
 * データ読み込み状態
 */
export interface DataState {
  data: CandleData[] | null;
  loading: boolean;
  error: string | null;
}

/**
 * テクニカル指標データ（EMA、RSI用）
 */
export interface IndicatorData {
  time: number;
  value: number;
}

/**
 * ボリンジャーバンドデータ
 */
export interface BollingerBandsData {
  time: number;
  upper: number;
  middle: number;
  lower: number;
}

/**
 * MACDデータ
 */
export interface MACDData {
  time: number;
  macd: number;
  signal: number;
  histogram: number;
}

/**
 * チャート表示設定
 */
export interface ChartSettings {
  showEMA12: boolean;
  showEMA26: boolean;
  showBollingerBands: boolean;
  showMACD: boolean;
  showRSI: boolean;
}
