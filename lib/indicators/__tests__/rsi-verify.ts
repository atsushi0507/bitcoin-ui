import { calculateRSI } from '../rsi';
import { OHLCData } from '../../types';

/**
 * RSI計算の検証スクリプト
 * 実際の価格データでRSIを計算し、結果を確認する
 */

// テスト用のサンプルデータ（実際の市場データに近い価格変動）
const testPrices = [
  44.00, 44.34, 44.09, 43.61, 44.33, 44.83, 45.10, 45.42,
  45.84, 46.08, 45.89, 46.03, 45.61, 46.28, 46.28, 46.00,
  46.03, 46.41, 46.22, 45.64, 46.21, 46.25, 45.71, 46.45,
  45.78, 45.35, 44.03, 44.18, 44.22, 44.57, 43.42, 42.66,
  43.13
];

const testData: OHLCData[] = testPrices.map((price, index) => ({
  time: 1609459200 + index * 3600, // 2021-01-01から1時間ごと
  open: price,
  high: price * 1.01,
  low: price * 0.99,
  close: price,
}));

console.log('=== RSI計算検証 ===\n');

// 期間14でRSIを計算
console.log('期間14でRSIを計算中...');
const rsi14 = calculateRSI(testData, 14);

console.log(`\n入力データ数: ${testData.length}`);
console.log(`RSI結果数: ${rsi14.length}`);
console.log(`期待される結果数: ${testData.length - 14} (データ数 - 期間)`);

if (rsi14.length === testData.length - 14) {
  console.log('✓ 結果数が正しい');
} else {
  console.log('✗ 結果数が不正');
}

// 最初の5つのRSI値を表示
console.log('\n最初の5つのRSI値:');
rsi14.slice(0, 5).forEach((point, index) => {
  const date = new Date(point.time * 1000).toISOString();
  console.log(`  ${index + 1}. 時間: ${date}, RSI: ${point.value.toFixed(2)}`);
});

// 最後の5つのRSI値を表示
console.log('\n最後の5つのRSI値:');
rsi14.slice(-5).forEach((point, index) => {
  const date = new Date(point.time * 1000).toISOString();
  console.log(`  ${rsi14.length - 4 + index}. 時間: ${date}, RSI: ${point.value.toFixed(2)}`);
});

// RSI値の統計情報
const rsiValues = rsi14.map(p => p.value);
const minRSI = Math.min(...rsiValues);
const maxRSI = Math.max(...rsiValues);
const avgRSI = rsiValues.reduce((sum, val) => sum + val, 0) / rsiValues.length;

console.log('\nRSI統計情報:');
console.log(`  最小値: ${minRSI.toFixed(2)}`);
console.log(`  最大値: ${maxRSI.toFixed(2)}`);
console.log(`  平均値: ${avgRSI.toFixed(2)}`);

// RSI値の範囲チェック
const allInRange = rsiValues.every(val => val >= 0 && val <= 100);
console.log(`\nすべてのRSI値が0-100の範囲内: ${allInRange ? '✓' : '✗'}`);

// 買われすぎ/売られすぎの判定
const overbought = rsiValues.filter(val => val > 70).length;
const oversold = rsiValues.filter(val => val < 30).length;
const neutral = rsiValues.filter(val => val >= 30 && val <= 70).length;

console.log('\nRSI分布:');
console.log(`  買われすぎ (>70): ${overbought} (${(overbought / rsiValues.length * 100).toFixed(1)}%)`);
console.log(`  中立 (30-70): ${neutral} (${(neutral / rsiValues.length * 100).toFixed(1)}%)`);
console.log(`  売られすぎ (<30): ${oversold} (${(oversold / rsiValues.length * 100).toFixed(1)}%)`);

// 異なる期間でのRSI計算
console.log('\n=== 異なる期間でのRSI計算 ===\n');

const periods = [7, 14, 21];
periods.forEach(period => {
  const rsi = calculateRSI(testData, period);
  if (rsi.length > 0) {
    const lastRSI = rsi[rsi.length - 1].value;
    console.log(`期間${period}: 最新RSI = ${lastRSI.toFixed(2)}`);
  }
});

// データ不足時のテスト
console.log('\n=== データ不足時のテスト ===\n');
const shortData = testData.slice(0, 10);
const rsiShort = calculateRSI(shortData, 14);
console.log(`データ数10、期間14: 結果数 = ${rsiShort.length} (期待値: 0)`);
console.log(rsiShort.length === 0 ? '✓ 正しく空配列を返す' : '✗ エラー');

// 上昇トレンドのテスト
console.log('\n=== 上昇トレンドのテスト ===\n');
const upTrendPrices = Array.from({ length: 30 }, (_, i) => 100 + i * 2);
const upTrendData: OHLCData[] = upTrendPrices.map((price, index) => ({
  time: 1609459200 + index * 3600,
  open: price,
  high: price,
  low: price,
  close: price,
}));
const rsiUpTrend = calculateRSI(upTrendData, 14);
const lastUpTrendRSI = rsiUpTrend[rsiUpTrend.length - 1].value;
console.log(`上昇トレンドの最新RSI: ${lastUpTrendRSI.toFixed(2)}`);
console.log(lastUpTrendRSI > 70 ? '✓ 買われすぎ領域 (>70)' : '✗ 期待値より低い');

// 下降トレンドのテスト
console.log('\n=== 下降トレンドのテスト ===\n');
const downTrendPrices = Array.from({ length: 30 }, (_, i) => 100 - i * 2);
const downTrendData: OHLCData[] = downTrendPrices.map((price, index) => ({
  time: 1609459200 + index * 3600,
  open: price,
  high: price,
  low: price,
  close: price,
}));
const rsiDownTrend = calculateRSI(downTrendData, 14);
const lastDownTrendRSI = rsiDownTrend[rsiDownTrend.length - 1].value;
console.log(`下降トレンドの最新RSI: ${lastDownTrendRSI.toFixed(2)}`);
console.log(lastDownTrendRSI < 30 ? '✓ 売られすぎ領域 (<30)' : '✗ 期待値より高い');

console.log('\n=== 検証完了 ===');
