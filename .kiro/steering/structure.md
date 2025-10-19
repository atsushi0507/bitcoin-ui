# Project Structure

## Directory Layout

```
app/
├── page.tsx                    # メインページコンポーネント（状態管理、データ読み込み）
├── layout.tsx                  # ルートレイアウト
└── globals.css                 # グローバルスタイル

components/
├── BitcoinChart.tsx           # チャート表示（lightweight-charts管理）
├── TimeframeSelector.tsx      # 時間足セレクター（UI）
├── LoadingSpinner.tsx         # ローディング表示
└── ErrorDisplay.tsx           # エラー表示

lib/
├── types.ts                   # 型定義（CandleData, ChartData, OHLCData, Timeframe）
├── csvParser.ts               # CSV読み込み・パース処理
├── timeframeAggregator.ts     # 時間足再集計ロジック
└── chartUtils.ts              # チャート関連ユーティリティ

public/
└── data/
    └── bitFlyerFX_BTC_JPY.csv # 価格データ（アクセスURL: /data/bitFlyerFX_BTC_JPY.csv）

.kiro/
├── specs/                     # 仕様書（requirements, design, tasks）
└── steering/                  # ステアリングルール
```

## Component Responsibilities

### Page Component (app/page.tsx)
- アプリケーションのメインエントリーポイント
- データ読み込みのオーケストレーション
- 状態管理（rawData, chartData, timeframe, loading, error）
- 子コンポーネントへのprops渡し

### BitcoinChart Component
- lightweight-chartsの初期化と管理
- チャートへのデータ設定
- レスポンシブ対応（ResizeObserver + debounce処理）
- クリーンアップ処理
- アクセシビリティ対応（ARIA属性）

### TimeframeSelector Component
- 時間足選択UIの表示
- 選択状態の視覚的フィードバック
- レスポンシブなボタンサイズ

### LoadingSpinner Component
- ローディング中のスピナー表示
- オプショナルなメッセージ表示

### ErrorDisplay Component
- エラーメッセージ表示
- 再試行ボタン（オプショナル）

## Data Flow

```
CSV File → csvParser → CandleData[] → timeframeAggregator → OHLCData[] → ohlcToChartData → ChartData[] → BitcoinChart
```

## Naming Conventions

- **Components:** PascalCase（例: BitcoinChart.tsx）
- **Utilities/Libs:** camelCase（例: csvParser.ts）
- **Types:** PascalCase（例: CandleData, Timeframe）
- **Constants:** UPPER_SNAKE_CASE（例: TIMEFRAME_SECONDS）
- **Functions:** camelCase（例: loadCSVData, aggregateTimeframe）

## File Organization Rules

- コンポーネントは `components/` ディレクトリに配置
- ビジネスロジック・ユーティリティは `lib/` ディレクトリに配置
- 型定義は `lib/types.ts` に集約
- 静的ファイルは `public/` ディレクトリに配置
