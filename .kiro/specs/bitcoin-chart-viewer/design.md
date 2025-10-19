# Design Document

## Overview

このドキュメントは、Bitcoin価格チャートビューアーの技術設計を定義します。Next.js App Routerをベースに、TypeScriptで型安全性を確保し、lightweight-chartsライブラリを使用してインタラクティブなチャート表示を実現します。アーキテクチャは、データ層・ビジネスロジック層・プレゼンテーション層を明確に分離し、将来的な機能拡張を容易にします。

**フェーズ2の追加機能:**
- ローソク足チャート表示
- テクニカル指標（EMA12、EMA26、ボリンジャーバンド）
- MACD指標（別パネル）
- RSI指標（別パネル）
- 指標表示設定機能

## Architecture

### System Architecture

```mermaid
graph TB
    A[Browser] --> B[Next.js App Router]
    B --> C[Page Component]
    C --> D[Multi-Chart Container]
    C --> E[TimeframeSelector Component]
    C --> F[Settings Panel]
    D --> G[Main Candlestick Chart]
    D --> H[MACD Chart]
    D --> I[RSI Chart]
    G --> J[lightweight-charts]
    H --> J
    I --> J
    C --> K[Data Processing Layer]
    K --> L[CSV Parser]
    K --> M[Timeframe Aggregator]
    K --> N[Indicator Calculator]
    N --> O[EMA Calculator]
    N --> P[Bollinger Bands Calculator]
    N --> Q[MACD Calculator]
    N --> R[RSI Calculator]
    L --> S[Local CSV File]
```

### Layer Architecture

1. **Presentation Layer (プレゼンテーション層)**
   - React コンポーネント
   - Tailwind CSS によるスタイリング
   - ユーザーインタラクション処理

2. **Business Logic Layer (ビジネスロジック層)**
   - 時間足の再集計ロジック
   - テクニカル指標の計算（EMA、ボリンジャーバンド、MACD、RSI）
   - データ変換・フォーマット処理
   - バリデーション

3. **Data Layer (データ層)**
   - CSV ファイル読み込み
   - データパース処理
   - 型定義

### Technology Stack

- **Framework:** Next.js 15+ (App Router)
- **Language:** TypeScript 5+
- **Styling:** Tailwind CSS 3+
- **Chart Library:** lightweight-charts 4+
- **CSV Parsing:** Papa Parse 5+
- **Build Tool:** Turbopack (Next.js default)

## Components and Interfaces

### Component Structure

```
app/
├── page.tsx                    # メインページコンポーネント
├── layout.tsx                  # ルートレイアウト
└── globals.css                 # グローバルスタイル

components/
├── MultiChartContainer.tsx    # 複数チャートのコンテナ（フェーズ2）
├── CandlestickChart.tsx       # ローソク足チャート（フェーズ2）
├── MACDChart.tsx              # MACDチャート（フェーズ2）
├── RSIChart.tsx               # RSIチャート（フェーズ2）
├── SettingsPanel.tsx          # 設定パネル（フェーズ2）
├── TimeframeSelector.tsx      # 時間足セレクター
├── LoadingSpinner.tsx         # ローディング表示
└── ErrorDisplay.tsx           # エラー表示

lib/
├── types.ts                   # 型定義
├── csvParser.ts               # CSV読み込み・パース
├── timeframeAggregator.ts     # 時間足再集計
├── indicators/                # テクニカル指標計算（フェーズ2）
│   ├── ema.ts                 # EMA計算
│   ├── bollingerBands.ts      # ボリンジャーバンド計算
│   ├── macd.ts                # MACD計算
│   └── rsi.ts                 # RSI計算
└── chartUtils.ts              # チャート関連ユーティリティ

hooks/
└── useChartSettings.ts        # 設定管理カスタムフック（フェーズ2）

public/
└── data/
    └── bitFlyerFX_BTC_JPY.csv # 価格データ
```

### Type Definitions

```typescript
// lib/types.ts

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
 * テクニカル指標データ（フェーズ2）
 */
export interface IndicatorData {
  time: number;
  value: number;
}

/**
 * ボリンジャーバンドデータ（フェーズ2）
 */
export interface BollingerBandsData {
  time: number;
  upper: number;
  middle: number;
  lower: number;
}

/**
 * MACDデータ（フェーズ2）
 */
export interface MACDData {
  time: number;
  macd: number;
  signal: number;
  histogram: number;
}

/**
 * チャート表示設定（フェーズ2）
 */
export interface ChartSettings {
  showEMA12: boolean;
  showEMA26: boolean;
  showBollingerBands: boolean;
  showMACD: boolean;
  showRSI: boolean;
}
```

### Component Interfaces

#### 1. Page Component (app/page.tsx)

**責務:**
- アプリケーションのメインエントリーポイント
- データ読み込みの orchestration
- 状態管理（データ、時間足、ローディング、エラー）
- 子コンポーネントへのprops渡し

**State:**
```typescript
const [rawData, setRawData] = useState<CandleData[] | null>(null);
const [chartData, setChartData] = useState<ChartData[] | null>(null);
const [timeframe, setTimeframe] = useState<Timeframe>('1min');
const [loading, setLoading] = useState<boolean>(true);
const [error, setError] = useState<string | null>(null);
```

**Effects:**
- 初回マウント時にCSVデータを読み込み
- 時間足変更時にデータを再集計

#### 2. BitcoinChart Component

**Props:**
```typescript
interface BitcoinChartProps {
  data: ChartData[];
  timeframe: Timeframe;
}
```

**責務:**
- lightweight-chartsの初期化と管理
- チャートへのデータ設定
- レスポンシブ対応（リサイズ処理）
- クリーンアップ処理
- アクセシビリティ対応（ARIA属性の設定）

**Implementation Details:**
- `useEffect`でチャートインスタンスを作成
- `useRef`でチャートコンテナとインスタンスを保持
- ResizeObserverで画面サイズ変更を検知
- **リサイズ処理の最適化:** 頻繁なresizeイベントに対応するため、debounce処理（200-300ms）を実装し、パフォーマンスを確保する

#### 3. TimeframeSelector Component

**Props:**
```typescript
interface TimeframeSelectorProps {
  currentTimeframe: Timeframe;
  onTimeframeChange: (timeframe: Timeframe) => void;
}
```

**責務:**
- 時間足選択UIの表示
- 選択状態の視覚的フィードバック
- レスポンシブなボタンサイズ

#### 4. LoadingSpinner Component

**Props:**
```typescript
interface LoadingSpinnerProps {
  message?: string;
}
```

**責務:**
- ローディング中のスピナー表示
- オプショナルなメッセージ表示

### Phase 2 Components

#### 5. MultiChartContainer Component

**Props:**
```typescript
interface MultiChartContainerProps {
  ohlcData: OHLCData[];
  timeframe: Timeframe;
  settings: ChartSettings;
}
```

**責務:**
- 複数のチャートパネルのレイアウト管理
- 各チャートへのデータ配信
- チャート間の同期（ズーム、パン）
- 高さの動的配分

**Implementation Details:**
- メインチャート（ローソク足）: 60%
- MACDチャート: 20%（表示時）
- RSIチャート: 20%（表示時）
- 非表示のチャートは高さ0に設定

#### 6. CandlestickChart Component

**Props:**
```typescript
interface CandlestickChartProps {
  data: OHLCData[];
  ema12?: IndicatorData[];
  ema26?: IndicatorData[];
  bollingerBands?: BollingerBandsData[];
  settings: ChartSettings;
}
```

**責務:**
- ローソク足チャートの描画
- EMA12、EMA26のライン表示
- ボリンジャーバンドの表示（塗りつぶし含む）
- 上昇/下降の色分け（緑/赤）

**Implementation Details:**
- lightweight-chartsのCandlestickSeriesを使用
- 複数のLineSeriesで指標を追加
- AreaSeriesでボリンジャーバンドの塗りつぶし

#### 7. MACDChart Component

**Props:**
```typescript
interface MACDChartProps {
  data: MACDData[];
}
```

**責務:**
- MACDラインの表示（青）
- シグナルラインの表示（赤）
- ヒストグラムの表示（緑/赤）
- ゼロラインの表示

**Implementation Details:**
- LineSeriesでMACDとシグナルを表示
- HistogramSeriesでヒストグラムを表示
- 色は値の正負で動的に変更

#### 8. RSIChart Component

**Props:**
```typescript
interface RSIChartProps {
  data: IndicatorData[];
}
```

**責務:**
- RSIラインの表示（紫）
- 70ライン（買われすぎ）の表示
- 30ライン（売られすぎ）の表示
- 50ライン（中央値）の表示
- 買われすぎ/売られすぎ領域の視覚化

**Implementation Details:**
- LineSeriesでRSIを表示
- PriceLineで70、50、30のラインを追加
- 背景色で領域を強調（オプション）

#### 9. SettingsPanel Component

**Props:**
```typescript
interface SettingsPanelProps {
  settings: ChartSettings;
  onSettingsChange: (settings: ChartSettings) => void;
  isOpen: boolean;
  onClose: () => void;
}
```

**責務:**
- 設定パネルのUI表示
- チェックボックスでの指標表示切り替え
- 設定の即時反映
- モバイル対応のレスポンシブUI

**Implementation Details:**
- モーダルまたはサイドパネルとして実装
- Tailwind CSSでスタイリング
- 設定変更時にonSettingsChangeコールバックを呼び出し
- ESCキーで閉じる機能

## Data Models

### CSV Data Flow

```mermaid
sequenceDiagram
    participant User
    participant Page
    participant CSVParser
    participant Aggregator
    participant Chart

    User->>Page: ページアクセス
    Page->>CSVParser: loadCSVData()
    CSVParser->>CSVParser: fetch CSV file
    CSVParser->>CSVParser: parse with Papa Parse
    CSVParser->>CSVParser: validate & transform
    CSVParser-->>Page: CandleData[]
    Page->>Aggregator: aggregateTimeframe(data, '1min')
    Aggregator-->>Page: ChartData[]
    Page->>Chart: render with data
    Chart-->>User: チャート表示
    
    User->>Page: 時間足変更 (5min)
    Page->>Aggregator: aggregateTimeframe(data, '5min')
    Aggregator->>Aggregator: group by timeframe
    Aggregator->>Aggregator: calculate OHLC
    Aggregator-->>Page: ChartData[]
    Page->>Chart: update data
    Chart-->>User: チャート更新
```

### Data Processing Logic

#### CSV Parser (lib/csvParser.ts)

```typescript
/**
 * CSVファイルを読み込み、パースする
 */
export async function loadCSVData(filePath: string): Promise<CandleData[]> {
  // 1. fetch APIでCSVファイルを取得
  // 2. Papa Parseでパース
  // 3. データ変換（文字列→数値、timestamp処理）
  // 4. バリデーション
  // 5. ソート（timestamp昇順）
  // 6. 返却
}
```

**Papa Parse設定例:**
```typescript
const parseConfig: Papa.ParseConfig = {
  header: true,              // ヘッダー行を使用
  dynamicTyping: true,       // 自動型変換（数値は数値型に）
  skipEmptyLines: true,      // 空行をスキップ
  transformHeader: (h) => h.trim(), // ヘッダーの空白除去
};
```

**処理詳細:**
- CSVヘッダーの検証
- 数値フィールドの型変換とバリデーション
- timestampの正規化（UNIX秒に統一）
- 欠損値・異常値のハンドリング

#### Timeframe Aggregator (lib/timeframeAggregator.ts)

```typescript
/**
 * 1分足データを指定された時間足に再集計
 * OHLCData形式で返却し、チャート描画時にChartDataに変換する
 */
export function aggregateTimeframe(
  data: CandleData[],
  timeframe: Timeframe
): OHLCData[] {
  // 1. 時間足の秒数を取得
  // 2. データを時間足ごとにグループ化
  // 3. 各グループでOHLCを計算
  // 4. OHLCData形式で返却
  // 5. 呼び出し側でChartData（close価格のみ）に変換
}

/**
 * OHLCDataをChartData（ラインチャート用）に変換
 */
export function ohlcToChartData(ohlcData: OHLCData[]): ChartData[] {
  return ohlcData.map(d => ({
    time: d.time,
    value: d.close,
  }));
}
```

**設計方針:**
- Aggregatorは汎用的なOHLC形式で返却することで、将来のローソク足表示に対応
- 現在のラインチャート表示では、close価格のみを使用
- データ変換は責務を分離し、変換関数を別途提供

**アルゴリズム:**
```
For each candle in data:
  1. Calculate bucket = floor(timestamp / timeframe_seconds) * timeframe_seconds
  2. Group candles by bucket
  3. For each bucket:
     - open = first candle's open
     - high = max of all highs
     - low = min of all lows
     - close = last candle's close
     - volume = sum of all volumes
  4. Convert to ChartData (time, value=close)
```

### Technical Indicator Calculations (Phase 2)

#### EMA Calculator (lib/indicators/ema.ts)

```typescript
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
  // 1. 最初のSMA（単純移動平均）を計算
  // 2. 乗数 = 2 / (period + 1)
  // 3. EMA = (close - previousEMA) * multiplier + previousEMA
  // 4. 十分なデータがない場合は空配列を返す
}
```

**アルゴリズム:**
- 最初のperiod個のデータでSMAを計算
- それ以降はEMA公式を適用
- データ不足時は空配列を返す

#### Bollinger Bands Calculator (lib/indicators/bollingerBands.ts)

```typescript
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
  // 1. SMA（中央線）を計算
  // 2. 標準偏差を計算
  // 3. 上部バンド = SMA + (stdDev * 標準偏差)
  // 4. 下部バンド = SMA - (stdDev * 標準偏差)
}
```

**アルゴリズム:**
- スライディングウィンドウでSMAと標準偏差を計算
- 各ポイントで上部・中央・下部バンドを算出

#### MACD Calculator (lib/indicators/macd.ts)

```typescript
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
  // 1. EMA12を計算
  // 2. EMA26を計算
  // 3. MACD = EMA12 - EMA26
  // 4. Signal = MACDの9期間EMA
  // 5. Histogram = MACD - Signal
}
```

**アルゴリズム:**
- EMA計算関数を再利用
- MACDラインからシグナルラインを計算
- ヒストグラムは差分

#### RSI Calculator (lib/indicators/rsi.ts)

```typescript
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
  // 1. 各期間の価格変動を計算
  // 2. 上昇幅の平均（avgGain）を計算
  // 3. 下降幅の平均（avgLoss）を計算
  // 4. RS = avgGain / avgLoss
  // 5. RSI = 100 - (100 / (1 + RS))
}
```

**アルゴリズム:**
- Wilder's Smoothing Method を使用
- 最初のperiod個でSMAを計算
- それ以降は平滑化された平均を使用
- RSI = 100 - (100 / (1 + RS))

### Settings Management (Phase 2)

#### useChartSettings Hook (hooks/useChartSettings.ts)

```typescript
/**
 * チャート設定を管理するカスタムフック
 * ローカルストレージに設定を永続化
 */
export function useChartSettings() {
  const [settings, setSettings] = useState<ChartSettings>({
    showEMA12: true,
    showEMA26: true,
    showBollingerBands: true,
    showMACD: true,
    showRSI: true,
  });

  // 初回マウント時にローカルストレージから設定を読み込み
  useEffect(() => {
    const saved = localStorage.getItem('chartSettings');
    if (saved) {
      setSettings(JSON.parse(saved));
    }
  }, []);

  // 設定変更時にローカルストレージに保存
  const updateSettings = (newSettings: Partial<ChartSettings>) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    localStorage.setItem('chartSettings', JSON.stringify(updated));
  };

  return { settings, updateSettings };
}
```

**責務:**
- 設定の状態管理
- ローカルストレージへの永続化
- 設定の読み込みと保存

## Error Handling

### Error Categories

1. **Data Loading Errors**
   - ファイルが見つからない
   - ネットワークエラー
   - パースエラー

2. **Data Validation Errors**
   - 不正なCSV形式
   - 必須フィールドの欠損
   - 数値変換エラー

3. **Chart Rendering Errors**
   - lightweight-chartsの初期化失敗
   - データ形式エラー

### Error Handling Strategy

```typescript
// Page Component でのエラーハンドリング例
try {
  setLoading(true);
  setError(null);
  const data = await loadCSVData('/data/bitFlyerFX_BTC_JPY.csv');
  setRawData(data);
  const aggregated = aggregateTimeframe(data, timeframe);
  setChartData(aggregated);
} catch (err) {
  const errorMessage = err instanceof Error 
    ? err.message 
    : 'データの読み込みに失敗しました';
  setError(errorMessage);
  console.error('Data loading error:', err);
} finally {
  setLoading(false);
}
```

### User-Facing Error Messages

- **ファイル読み込みエラー:** "データファイルの読み込みに失敗しました。ファイルが存在するか確認してください。"
- **パースエラー:** "データの解析に失敗しました。ファイル形式を確認してください。"
- **チャート描画エラー:** "チャートの表示に失敗しました。ページを再読み込みしてください。"

### Error UI Component

エラー発生時は、以下のようなシンプルなフォールバックUIを表示します:

```typescript
// ErrorDisplay Component
interface ErrorDisplayProps {
  message: string;
  onRetry?: () => void;
}

function ErrorDisplay({ message, onRetry }: ErrorDisplayProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
        <h2 className="text-red-800 text-lg font-semibold mb-2">
          エラーが発生しました
        </h2>
        <p className="text-red-600 mb-4">{message}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            再試行
          </button>
        )}
      </div>
    </div>
  );
}
```

## Testing Strategy

### Unit Tests

1. **CSV Parser Tests**
   - 正常なCSVファイルのパース
   - 異常なデータのハンドリング
   - 型変換の正確性

2. **Timeframe Aggregator Tests**
   - 各時間足での正確な集計
   - エッジケース（データが少ない場合）
   - OHLC計算の正確性

3. **Utility Functions Tests**
   - 日時フォーマット
   - 価格フォーマット

### Integration Tests

1. **Data Flow Tests**
   - CSV読み込み → 集計 → チャート表示の一連の流れ
   - 時間足切り替え時のデータ更新

2. **Component Integration Tests**
   - Page と子コンポーネント間のprops渡し
   - イベントハンドラの動作

### Manual Testing Checklist

- [ ] 初回ロード時にチャートが表示される
- [ ] 各時間足でチャートが正しく表示される
- [ ] ズーム・パン操作が滑らかに動作する
- [ ] ツールチップが正しい情報を表示する
- [ ] モバイルでタッチ操作が動作する
- [ ] ローディングスピナーが表示される
- [ ] エラー時に適切なメッセージが表示される
- [ ] レスポンシブデザインが機能する

## Performance Considerations

### Optimization Strategies

1. **Data Processing**
   - メモ化: 同じ時間足への切り替え時は再計算をスキップ
   - 効率的なグループ化アルゴリズム（O(n)）

2. **Chart Rendering**
   - lightweight-chartsの最適化設定
   - 不要な再レンダリングの防止（React.memo、useMemo）

3. **Memory Management**
   - チャートインスタンスの適切なクリーンアップ
   - 大きなデータセットの効率的な処理

### Performance Targets

- 初回ロード: < 3秒（5000データポイント）
- 時間足切り替え: < 2秒（指標計算含む）
- チャート操作: 60 FPS
- 指標計算: < 500ms（各指標）

### Phase 2 Performance Considerations

1. **Indicator Calculation Optimization**
   - 指標計算結果のメモ化（useMemo）
   - 時間足とデータが変わらない場合は再計算をスキップ
   - Web Workerでの並列計算（将来的な最適化）

2. **Chart Synchronization**
   - 複数チャート間でタイムスケールを共有
   - 1つのチャートの操作を他のチャートに伝播
   - debounce処理で過度な更新を防止

3. **Conditional Rendering**
   - 非表示の指標は計算をスキップ
   - 非表示のチャートパネルはDOMから除外

## Responsive Design

### Breakpoints

```css
/* Tailwind CSS breakpoints */
sm: 640px   /* モバイル横向き */
md: 768px   /* タブレット */
lg: 1024px  /* デスクトップ */
xl: 1280px  /* 大画面 */
```

### Layout Strategy

**Mobile (< 768px):**
- 全体の高さ: 90vh
- メインチャート: 60%
- MACDチャート: 20%（表示時）
- RSIチャート: 20%（表示時）
- 時間足ボタン: 大きめ（py-3 px-4）
- 設定パネル: フルスクリーンモーダル
- 縦スクロール可能

**Desktop (>= 768px):**
- 全体の高さ: 85vh
- メインチャート: 60%
- MACDチャート: 20%（表示時）
- RSIチャート: 20%（表示時）
- 時間足ボタン: 標準サイズ（py-2 px-3）
- 設定パネル: サイドパネル（右側）
- 横幅いっぱいに表示

### Phase 2 Layout Details

**Chart Height Distribution:**
```typescript
// すべて表示時
mainChart: 60%
macdChart: 20%
rsiChart: 20%

// MACDのみ非表示
mainChart: 70%
rsiChart: 30%

// RSIのみ非表示
mainChart: 70%
macdChart: 30%

// 両方非表示
mainChart: 100%
```

**Settings Panel:**
- デスクトップ: 右側スライドイン（幅300px）
- モバイル: 下からスライドアップ（高さ50vh）
- 背景オーバーレイで閉じる機能
- アニメーション: transition-transform 300ms

## Extensibility Design

### Future Feature Hooks

1. **Technical Indicators**
   ```typescript
   // 将来の拡張ポイント
   interface IndicatorConfig {
     type: 'EMA' | 'MACD' | 'RSI';
     params: Record<string, number>;
   }
   
   // チャートに複数のシリーズを追加可能
   function addIndicator(chart: IChartApi, indicator: IndicatorConfig) {
     // 実装
   }
   ```

2. **Multiple Data Sources**
   ```typescript
   // データソースの抽象化
   interface DataSource {
     load(): Promise<CandleData[]>;
   }
   
   class CSVDataSource implements DataSource {
     async load() { /* ... */ }
   }
   
   class APIDataSource implements DataSource {
     async load() { /* ... */ }
   }
   ```

3. **Chart Overlays**
   - 売買シグナルのマーカー
   - 注釈・メモ機能
   - トレンドライン描画

### Code Organization for Extensibility

- **Separation of Concerns:** データ取得、処理、表示を分離
- **Single Responsibility Principle:** 各コンポーネント・関数は単一の責務のみを持つ
- **Dependency Injection:** データソースを外部から注入可能に
- **Plugin Architecture:** インジケーターをプラグインとして追加
- **Type Safety:** 厳密な型定義で拡張時のエラーを防止
- **Accessibility (A11y):** ARIA属性、キーボード操作、スクリーンリーダー対応を考慮
  - チャートコンテナに適切なrole属性を設定
  - 時間足セレクターはキーボードナビゲーション可能に
  - エラーメッセージはaria-live領域で通知

## Security Considerations

1. **Input Validation**
   - CSVデータの厳密なバリデーション
   - XSS対策（Reactのデフォルト機能で対応）

2. **File Access**
   - publicディレクトリ内のファイルのみアクセス可能
   - パストラバーサル対策

3. **Client-Side Only**
   - 認証・認可は不要（ローカルデータのみ）
   - 外部API通信なし

## Deployment Considerations

### Development Environment

```bash
npm run dev
# または
yarn dev
```

### Production Build

```bash
npm run build
npm start
```

### Environment Variables

現時点では不要（将来的にAPI連携時に使用）

```env
# 将来の拡張用
# NEXT_PUBLIC_API_URL=https://api.example.com
# NEXT_PUBLIC_DATA_SOURCE=csv
```

## Dependencies

### Core Dependencies

```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.0.0",
    "react-dom": "^18.0.0",
    "lightweight-charts": "^4.0.0",
    "papaparse": "^5.4.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "@types/react": "^18.0.0",
    "@types/papaparse": "^5.3.0",
    "typescript": "^5.0.0",
    "tailwindcss": "^3.0.0",
    "autoprefixer": "^10.0.0",
    "postcss": "^8.0.0"
  }
}
```

## Implementation Notes

1. **CSV File Location**
   - 開発環境: `public/data/bitFlyerFX_BTC_JPY.csv`
   - アクセスURL: `/data/bitFlyerFX_BTC_JPY.csv`

2. **Chart Configuration**
   ```typescript
   const chartOptions = {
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
   };
   ```

3. **Data Transformation**
   - CSVの価格は整数（satoshi単位）で保存されている可能性
   - 表示時に適切な単位に変換（例: ÷ 100）

4. **Browser Compatibility**
   - モダンブラウザ（Chrome, Firefox, Safari, Edge）
   - ES2020+ features使用

## Phase 2 Implementation Notes

1. **Candlestick Chart Configuration**
   ```typescript
   const candlestickSeries = chart.addCandlestickSeries({
     upColor: '#26a69a',      // 上昇: 緑
     downColor: '#ef5350',    // 下降: 赤
     borderVisible: false,
     wickUpColor: '#26a69a',
     wickDownColor: '#ef5350',
   });
   ```

2. **Indicator Line Colors**
   - EMA12: 青 (#2196F3)
   - EMA26: オレンジ (#FF9800)
   - ボリンジャーバンド中央線: グレー (#9E9E9E)
   - ボリンジャーバンド上下線: ライトグレー (#BDBDBD)
   - MACDライン: 青 (#2196F3)
   - シグナルライン: 赤 (#F44336)
   - RSIライン: 紫 (#9C27B0)

3. **Data Validation**
   - 指標計算前に十分なデータポイントがあるか確認
   - EMA26: 最低26ポイント必要
   - RSI14: 最低15ポイント必要（初期値計算のため）
   - MACD: 最低34ポイント必要（26 + 9 - 1）

4. **Chart Synchronization (Enhanced)**
   ```typescript
   // タイムスケール同期
   mainChart.timeScale().subscribeVisibleTimeRangeChange((timeRange) => {
     if (timeRange) {
       macdChart.timeScale().setVisibleRange(timeRange);
       rsiChart.timeScale().setVisibleRange(timeRange);
     }
   });

   // クロスヘア同期
   mainChart.subscribeCrosshairMove((param) => {
     if (param.time) {
       macdChart.setCrosshairPosition(param.time, param.seriesData);
       rsiChart.setCrosshairPosition(param.time, param.seriesData);
     } else {
       macdChart.clearCrosshairPosition();
       rsiChart.clearCrosshairPosition();
     }
   });

   // 双方向同期（MACDとRSIからメインチャートへも）
   macdChart.subscribeCrosshairMove((param) => {
     syncCrosshairToOtherCharts(param, [mainChart, rsiChart]);
   });
   ```

5. **Settings Storage Key**
   - ローカルストレージキー: `chartSettings`
   - JSON形式で保存
   - デフォルト値: すべてtrue

6. **Error Handling for Indicators**
   - データ不足時は指標を非表示
   - 計算エラー時はコンソールに警告を出力
   - ユーザーには「データ不足」メッセージを表示

## Phase 2 Improvements

### Chart Synchronization Enhancement

**横軸の完全同期:**
- すべてのチャートで同じ `timeScale` 設定を使用
- `fitContent()` を呼び出す際は全チャートで同時に実行
- 初期表示時に全チャートの時間範囲を統一

**クロスヘア同期の実装:**
```typescript
interface ChartSyncManager {
  charts: IChartApi[];
  
  syncCrosshair(sourceChart: IChartApi, param: MouseEventParams): void;
  syncTimeScale(sourceChart: IChartApi, timeRange: TimeRange): void;
  clearAllCrosshairs(): void;
}
```

### Mobile Scroll Optimization

**レイアウト調整:**
```typescript
// モバイルレイアウト
<div className="min-h-screen overflow-y-auto">
  <header className="sticky top-0 z-10 bg-white">
    {/* タイトル、時間足セレクター、設定ボタン */}
  </header>
  <main className="h-[calc(100vh-120px)] overflow-hidden">
    {/* チャートコンテナ（固定高さ、内部でチャートを配置） */}
  </main>
</div>
```

**タッチ操作の最適化:**
- チャートエリアは `touch-action: pan-x pinch-zoom` を設定
- 縦スクロールは親コンテナで処理
- チャート内では横方向のパン・ピンチズームのみ許可

### Header Layout

**デスクトップレイアウト:**
```
┌─────────────────────────────────────────────────┐
│ Bitcoin Chart Viewer    [1m][5m]...[1d]  [⚙️]  │
└─────────────────────────────────────────────────┘
```

**モバイルレイアウト:**
```
┌─────────────────────────────────────┐
│ Bitcoin Chart Viewer          [⚙️]  │
│ [1m][5m][15m][30m][1h][4h][1d]     │
└─────────────────────────────────────┘
```

**実装詳細:**
- タイトル: text-xl font-bold（デスクトップ）、text-lg font-bold（モバイル）
- 設定ボタン: 最低44x44pxのタップターゲット
- 時間足セレクター: モバイルでは2行目に配置
- sticky ヘッダーでスクロール時も表示
