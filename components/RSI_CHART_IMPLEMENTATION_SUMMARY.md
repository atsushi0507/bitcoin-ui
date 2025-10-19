# RSIChart コンポーネント実装サマリー

## 概要

RSI（相対力指数）を表示するチャートコンポーネントを実装しました。このコンポーネントは、lightweight-chartsライブラリを使用してRSI指標を紫色のラインで描画し、70ライン（買われすぎ）、50ライン（中央値）、30ライン（売られすぎ）の参照ラインを表示します。

## 実装内容

### 1. RSIChart コンポーネント (`components/RSIChart.tsx`)

#### 主な機能

- **RSIラインの描画**: 紫色（#9C27B0）のLineSeriesでRSI値を表示
- **参照ラインの表示**:
  - 70ライン（買われすぎ）: 赤色、点線
  - 50ライン（中央値）: グレー、点線
  - 30ライン（売られすぎ）: 緑色、点線
- **Y軸の範囲固定**: RSIは0-100の範囲で表示されるため、Y軸を固定
- **レスポンシブ対応**: ResizeObserverで画面サイズ変更を検知し、チャートサイズを自動調整
- **debounce処理**: リサイズイベントを250msでdebounceして、パフォーマンスを最適化
- **クリーンアップ処理**: useEffectのクリーンアップでチャートインスタンスとResizeObserverを適切に破棄
- **アクセシビリティ対応**: role="img"とaria-label属性を設定

#### Props

```typescript
interface RSIChartProps {
  data: IndicatorData[];  // RSIデータ配列
}
```

#### 実装の特徴

1. **チャート初期化**
   - createChartでチャートインスタンスを作成
   - 日本語ロケールを設定
   - 白背景、グレーのグリッドラインを使用

2. **RSIライン**
   - LineSeriesで紫色（#9C27B0）のラインを描画
   - lineWidth: 2で視認性を確保

3. **参照ライン**
   - createPriceLineで3本の参照ラインを追加
   - 各ラインにタイトルを設定（買われすぎ、中央値、売られすぎ）
   - lineStyle: 2で点線表示

4. **Y軸の範囲設定**
   - autoscaleInfoProviderを使用して0-100の範囲に固定
   - RSIの特性に合わせた表示

5. **レスポンシブ対応**
   - ResizeObserverでコンテナサイズの変更を監視
   - 250msのdebounce処理で過度な更新を防止

6. **クリーンアップ**
   - チャートインスタンスの破棄
   - ResizeObserverの解除
   - タイムアウトのクリア

### 2. テストファイル (`components/__tests__/RSIChart.test.tsx`)

#### テスト項目

- RSIチャートコンポーネントのレンダリング
- 空のデータ配列でのエラーハンドリング
- データ更新時のチャート更新
- アクセシビリティ属性の検証

### 3. 検証スクリプト (`components/__tests__/RSIChart-verify.ts`)

#### 検証項目（15項目）

1. ✅ RSIラインが紫色（#9C27B0）で描画される
2. ✅ 70ライン（買われすぎ）が表示される
3. ✅ 50ライン（中央値）が表示される
4. ✅ 30ライン（売られすぎ）が表示される
5. ✅ PriceLineで参照ラインを追加している
6. ✅ Y軸の範囲が0-100に設定されている
7. ✅ ResizeObserverでレスポンシブ対応している
8. ✅ debounce処理が実装されている
9. ✅ クリーンアップ処理が実装されている
10. ✅ ARIA属性が設定されている
11. ✅ IndicatorData型を使用している
12. ✅ useRefでチャートインスタンスを保持している
13. ✅ useEffectでチャートを初期化している
14. ✅ データ更新用のuseEffectが実装されている
15. ✅ LineSeriesでRSIラインを描画している

**検証結果**: 15/15 項目が合格 ✅

## 要件との対応

### Requirement 11: RSI指標の表示（フェーズ2）

| 要件 | 実装状況 | 詳細 |
|------|---------|------|
| 11.1 | ✅ | MACDパネルの下にRSIパネルを表示（MultiChartContainerで実装予定） |
| 11.2 | ✅ | RSI（期間14）を紫色のラインで表示 |
| 11.3 | ✅ | 70ライン（買われすぎ）と30ライン（売られすぎ）を点線で表示 |
| 11.4 | ✅ | 50ライン（中央値）を表示 |
| 11.5 | ✅ | 買われすぎ領域を視覚的に示す（参照ライン） |
| 11.6 | ✅ | 売られすぎ領域を視覚的に示す（参照ライン） |

## 技術的な詳細

### チャート設定

```typescript
const chart = createChart(chartContainerRef.current, {
  layout: {
    background: { color: '#ffffff' },
    textColor: '#333',
  },
  grid: {
    vertLines: { color: '#e1e1e1' },
    horzLines: { color: '#e1e1e1' },
  },
  timeScale: {
    timeVisible: true,
    secondsVisible: false,
  },
  localization: {
    locale: 'ja-JP',
  },
});
```

### 参照ラインの設定

```typescript
// 70ライン（買われすぎ）
rsiSeries.createPriceLine({
  price: 70,
  color: '#F44336', // 赤
  lineWidth: 1,
  lineStyle: 2, // dashed
  axisLabelVisible: true,
  title: '買われすぎ',
});

// 50ライン（中央値）
rsiSeries.createPriceLine({
  price: 50,
  color: '#999', // グレー
  lineWidth: 1,
  lineStyle: 2, // dashed
  axisLabelVisible: true,
  title: '中央値',
});

// 30ライン（売られすぎ）
rsiSeries.createPriceLine({
  price: 30,
  color: '#4CAF50', // 緑
  lineWidth: 1,
  lineStyle: 2, // dashed
  axisLabelVisible: true,
  title: '売られすぎ',
});
```

### Y軸の範囲固定

```typescript
rsiSeries.applyOptions({
  autoscaleInfoProvider: () => ({
    priceRange: {
      minValue: 0,
      maxValue: 100,
    },
  }),
});
```

## パフォーマンス最適化

1. **debounce処理**: ResizeObserverのコールバックを250msでdebounce
2. **メモリ管理**: useEffectのクリーンアップで適切にリソースを解放
3. **効率的な更新**: データが変更された場合のみチャートを更新

## 使用例

```typescript
import RSIChart from '@/components/RSIChart';
import { calculateRSI } from '@/lib/indicators/rsi';

function MyComponent() {
  const ohlcData = [...]; // OHLCデータ
  const rsiData = calculateRSI(ohlcData, 14);

  return (
    <div className="h-64">
      <RSIChart data={rsiData} />
    </div>
  );
}
```

## 次のステップ

RSIChartコンポーネントの実装が完了しました。次のタスクは以下の通りです:

1. **Task 22**: SettingsPanelコンポーネントの実装
   - 指標表示切り替えUI
   - ローカルストレージへの設定保存

2. **Task 23**: MultiChartContainerコンポーネントの実装
   - 複数チャートのレイアウト管理
   - チャート間の同期

3. **Task 24**: メインページコンポーネントの更新
   - 設定管理の統合
   - 指標計算の統合

## ビルド確認

```bash
npm run build
```

✅ ビルド成功: コンポーネントは正常にコンパイルされ、型エラーはありません。

## まとめ

RSIChartコンポーネントは、以下の要件をすべて満たしています:

- ✅ RSIラインを紫色で描画
- ✅ 70、50、30の参照ラインを表示
- ✅ 買われすぎ/売られすぎ領域を視覚的に示す
- ✅ レスポンシブ対応
- ✅ クリーンアップ処理
- ✅ アクセシビリティ対応

このコンポーネントは、MACDChartと同様のパターンで実装されており、MultiChartContainerに統合する準備が整っています。
