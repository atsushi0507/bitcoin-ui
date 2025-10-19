import Papa from 'papaparse';
import { CandleData } from './types';

/**
 * CSVの生データ型（Papa Parseから返される形式）
 */
interface RawCSVRow {
  time?: number;
  timestamp?: string;
  open?: number;
  high?: number;
  low?: number;
  close?: number;
  volumefrom?: number;
  volumeto?: number;
}

/**
 * CSVファイルを読み込み、パースしてCandleData配列を返す
 * @param filePath - CSVファイルのパス（例: '/data/bitFlyerFX_BTC_JPY.csv'）
 * @returns CandleData配列のPromise
 * @throws ファイル読み込みエラー、パースエラー、バリデーションエラー
 */
export async function loadCSVData(filePath: string): Promise<CandleData[]> {
  try {
    // 1. fetch APIでCSVファイルを取得
    const response = await fetch(filePath);
    
    if (!response.ok) {
      throw new Error(
        `データファイルの読み込みに失敗しました。ファイルが存在するか確認してください。(Status: ${response.status})`
      );
    }

    const csvText = await response.text();

    // 2. Papa Parseでパース
    const parseResult = await new Promise<Papa.ParseResult<RawCSVRow>>((resolve, reject) => {
      Papa.parse<RawCSVRow>(csvText, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
        transformHeader: (header) => header.trim().toLowerCase(),
        complete: resolve,
        error: reject,
      });
    });

    // 3. パースエラーのチェック
    if (parseResult.errors.length > 0) {
      const errorMessages = parseResult.errors
        .map(err => `行${err.row}: ${err.message}`)
        .join(', ');
      throw new Error(`データの解析に失敗しました: ${errorMessages}`);
    }

    if (!parseResult.data || parseResult.data.length === 0) {
      throw new Error('データファイルが空です。');
    }

    // 4. データ変換とバリデーション
    const candleData: CandleData[] = parseResult.data
      .map((row, index) => {
        try {
          return validateAndTransformRow(row, index);
        } catch (error) {
          console.warn(`行${index + 2}をスキップ:`, error);
          return null;
        }
      })
      .filter((data): data is CandleData => data !== null);

    if (candleData.length === 0) {
      throw new Error('有効なデータが見つかりませんでした。ファイル形式を確認してください。');
    }

    // 5. timestamp昇順にソート
    candleData.sort((a, b) => a.timestamp - b.timestamp);

    return candleData;
  } catch (error) {
    // エラーハンドリング
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('データの読み込み中に予期しないエラーが発生しました。');
  }
}

/**
 * CSVの1行をバリデーションしてCandleData型に変換
 * @param row - パースされたCSV行
 * @param index - 行番号（エラーメッセージ用）
 * @returns CandleData
 * @throws バリデーションエラー
 */
function validateAndTransformRow(row: RawCSVRow, index: number): CandleData {
  // 必須フィールドの存在チェック
  const requiredFields = ['time', 'open', 'high', 'low', 'close', 'volumefrom', 'volumeto'];
  const missingFields = requiredFields.filter(field => {
    const value = row[field as keyof RawCSVRow];
    return value === undefined || value === null;
  });

  if (missingFields.length > 0) {
    throw new Error(`必須フィールドが不足しています: ${missingFields.join(', ')}`);
  }

  // 数値フィールドのバリデーション
  const timestamp = validateNumber(row.time!, 'timestamp', index);
  const open = validateNumber(row.open!, 'open', index);
  const high = validateNumber(row.high!, 'high', index);
  const low = validateNumber(row.low!, 'low', index);
  const close = validateNumber(row.close!, 'close', index);
  const volumeFrom = validateNumber(row.volumefrom!, 'volumefrom', index);
  const volumeTo = validateNumber(row.volumeto!, 'volumeto', index);

  // OHLC関係の妥当性チェック
  if (high < low) {
    throw new Error(`high (${high}) が low (${low}) より小さい値です`);
  }
  if (open < low || open > high) {
    throw new Error(`open (${open}) が high-low の範囲外です`);
  }
  if (close < low || close > high) {
    throw new Error(`close (${close}) が high-low の範囲外です`);
  }

  // timestampをUNIX秒に正規化（既にUNIX秒の場合はそのまま）
  const normalizedTimestamp = normalizeTimestamp(timestamp);

  return {
    timestamp: normalizedTimestamp,
    open,
    high,
    low,
    close,
    volumeFrom,
    volumeTo,
  };
}

/**
 * 数値フィールドのバリデーション
 * @param value - 検証する値
 * @param fieldName - フィールド名
 * @param index - 行番号
 * @returns 検証済みの数値
 * @throws バリデーションエラー
 */
function validateNumber(value: number, fieldName: string, index: number): number {
  if (typeof value !== 'number' || isNaN(value)) {
    throw new Error(`${fieldName} が数値ではありません`);
  }
  if (!isFinite(value)) {
    throw new Error(`${fieldName} が無限大です`);
  }
  if (value < 0 && !fieldName.includes('timestamp')) {
    throw new Error(`${fieldName} が負の値です`);
  }
  return value;
}

/**
 * timestampをUNIX秒に正規化
 * @param timestamp - 元のtimestamp値
 * @returns UNIX秒
 */
function normalizeTimestamp(timestamp: number): number {
  // timestampがミリ秒単位の場合は秒に変換
  // 2000年以降のUNIX秒は946684800以上なので、それより大きい値はミリ秒と判断
  if (timestamp > 10000000000) {
    return Math.floor(timestamp / 1000);
  }
  return timestamp;
}
