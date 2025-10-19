import { calculateRSI } from '../rsi';
import { OHLCData } from '../../types';

describe('calculateRSI', () => {
  // テスト用のサンプルデータを生成
  const generateTestData = (prices: number[]): OHLCData[] => {
    return prices.map((price, index) => ({
      time: 1000000 + index * 60,
      open: price,
      high: price,
      low: price,
      close: price,
    }));
  };

  test('データ不足時は空配列を返す', () => {
    const data = generateTestData([100, 101, 102]);
    const result = calculateRSI(data, 14);
    expect(result).toEqual([]);
  });

  test('期間14でRSIを正しく計算する', () => {
    // 上昇トレンドのデータ
    const prices = [
      44, 44.34, 44.09, 43.61, 44.33, 44.83, 45.10, 45.42,
      45.84, 46.08, 45.89, 46.03, 45.61, 46.28, 46.28, 46.00,
      46.03, 46.41, 46.22, 45.64
    ];
    const data = generateTestData(prices);
    const result = calculateRSI(data, 14);
    
    // 結果が返されることを確認
    expect(result.length).toBeGreaterThan(0);
    
    // RSI値が0-100の範囲内であることを確認
    result.forEach(point => {
      expect(point.value).toBeGreaterThanOrEqual(0);
      expect(point.value).toBeLessThanOrEqual(100);
    });
    
    // 最初のRSI値が妥当な範囲にあることを確認（上昇トレンドなので50以上）
    expect(result[0].value).toBeGreaterThan(50);
  });

  test('下降トレンドで低いRSI値を返す', () => {
    // 下降トレンドのデータ
    const prices = [
      50, 49, 48, 47, 46, 45, 44, 43,
      42, 41, 40, 39, 38, 37, 36, 35,
      34, 33, 32, 31
    ];
    const data = generateTestData(prices);
    const result = calculateRSI(data, 14);
    
    expect(result.length).toBeGreaterThan(0);
    
    // 下降トレンドなのでRSI値は低い（30未満）
    expect(result[result.length - 1].value).toBeLessThan(30);
  });

  test('上昇トレンドで高いRSI値を返す', () => {
    // 上昇トレンドのデータ
    const prices = [
      30, 31, 32, 33, 34, 35, 36, 37,
      38, 39, 40, 41, 42, 43, 44, 45,
      46, 47, 48, 49
    ];
    const data = generateTestData(prices);
    const result = calculateRSI(data, 14);
    
    expect(result.length).toBeGreaterThan(0);
    
    // 上昇トレンドなのでRSI値は高い（70以上）
    expect(result[result.length - 1].value).toBeGreaterThan(70);
  });

  test('横ばいトレンドで中間のRSI値を返す', () => {
    // 横ばいのデータ
    const prices = [
      50, 50.1, 49.9, 50, 50.2, 49.8, 50, 50.1,
      49.9, 50, 50.1, 49.9, 50, 50.2, 49.8, 50,
      50.1, 49.9, 50, 50.1
    ];
    const data = generateTestData(prices);
    const result = calculateRSI(data, 14);
    
    expect(result.length).toBeGreaterThan(0);
    
    // 横ばいなのでRSI値は50付近
    const lastRSI = result[result.length - 1].value;
    expect(lastRSI).toBeGreaterThan(40);
    expect(lastRSI).toBeLessThan(60);
  });

  test('カスタム期間でRSIを計算する', () => {
    const prices = Array.from({ length: 30 }, (_, i) => 100 + i);
    const data = generateTestData(prices);
    
    // 期間7でRSIを計算
    const result = calculateRSI(data, 7);
    
    expect(result.length).toBeGreaterThan(0);
    expect(result.length).toBe(data.length - 7);
    
    // RSI値が0-100の範囲内であることを確認
    result.forEach(point => {
      expect(point.value).toBeGreaterThanOrEqual(0);
      expect(point.value).toBeLessThanOrEqual(100);
    });
  });

  test('すべて上昇の場合、RSIは100に近づく', () => {
    // すべて上昇のデータ
    const prices = Array.from({ length: 30 }, (_, i) => 100 + i * 2);
    const data = generateTestData(prices);
    const result = calculateRSI(data, 14);
    
    // 最後のRSI値は100に近い
    expect(result[result.length - 1].value).toBeGreaterThan(95);
  });

  test('すべて下降の場合、RSIは0に近づく', () => {
    // すべて下降のデータ
    const prices = Array.from({ length: 30 }, (_, i) => 100 - i * 2);
    const data = generateTestData(prices);
    const result = calculateRSI(data, 14);
    
    // 最後のRSI値は0に近い
    expect(result[result.length - 1].value).toBeLessThan(5);
  });

  test('時間軸が正しく設定される', () => {
    const prices = Array.from({ length: 20 }, (_, i) => 100 + i);
    const data = generateTestData(prices);
    const result = calculateRSI(data, 14);
    
    // 最初のRSI値の時間は15番目のデータポイント（インデックス14）の時間
    expect(result[0].time).toBe(data[14].time);
    
    // 時間が昇順であることを確認
    for (let i = 1; i < result.length; i++) {
      expect(result[i].time).toBeGreaterThan(result[i - 1].time);
    }
  });

  test('空配列を渡すと空配列を返す', () => {
    const result = calculateRSI([], 14);
    expect(result).toEqual([]);
  });

  test('nullを渡すと空配列を返す', () => {
    const result = calculateRSI(null as any, 14);
    expect(result).toEqual([]);
  });

  test('実際の価格データでRSIを計算する', () => {
    // より現実的な価格変動データ
    const prices = [
      100, 102, 101, 103, 105, 104, 106, 108,
      107, 109, 111, 110, 112, 114, 113, 115,
      117, 116, 118, 120, 119, 121, 123, 122
    ];
    const data = generateTestData(prices);
    const result = calculateRSI(data, 14);
    
    expect(result.length).toBe(10); // 24 - 14 = 10
    
    // すべてのRSI値が妥当な範囲にあることを確認
    result.forEach(point => {
      expect(point.value).toBeGreaterThanOrEqual(0);
      expect(point.value).toBeLessThanOrEqual(100);
      expect(isNaN(point.value)).toBe(false);
    });
    
    // 上昇トレンドなのでRSI値は高め
    expect(result[result.length - 1].value).toBeGreaterThan(60);
  });
});
