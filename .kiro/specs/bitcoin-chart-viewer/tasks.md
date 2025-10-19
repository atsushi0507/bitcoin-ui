# Implementation Plan

- [x] 1. Next.jsプロジェクトのセットアップと基本構成
  - Next.js 15+プロジェクトを作成し、TypeScript、Tailwind CSSを設定する
  - 必要な依存関係（lightweight-charts、papaparse）をインストールする
  - CSVファイルをpublicディレクトリに配置する
  - _Requirements: 1.1, 1.2, 7.2_

- [x] 2. 型定義の実装
  - `lib/types.ts`を作成し、CandleData、ChartData、OHLCData、Timeframe型を定義する
  - TIMEFRAME_SECONDSマッピングを定義する
  - DataState型を定義する
  - _Requirements: 6.3_

- [x] 3. CSVパーサーの実装
  - [x] 3.1 基本的なCSV読み込み機能を実装
    - `lib/csvParser.ts`を作成する
    - fetch APIでCSVファイルを取得する関数を実装する
    - Papa Parseを使用してCSVをパースする（dynamicTyping、skipEmptyLinesオプション付き）
    - _Requirements: 1.1, 1.6_

  - [x] 3.2 データ変換とバリデーション機能を実装
    - パースされたデータをCandleData型に変換する
    - 数値フィールドのバリデーションを実装する
    - timestampをUNIX秒に正規化する
    - データをtimestamp昇順にソートする
    - _Requirements: 1.6, 1.4_

  - [x] 3.3 CSVパーサーのエラーハンドリングを実装
    - ファイル読み込みエラーのハンドリング
    - パースエラーのハンドリング
    - 適切なエラーメッセージを返す
    - _Requirements: 1.4, 1.5_

- [x] 4. 時間足集計ロジックの実装
  - [x] 4.1 基本的な時間足集計関数を実装
    - `lib/timeframeAggregator.ts`を作成する
    - aggregateTimeframe関数を実装し、OHLCData[]を返す
    - データを時間足ごとにグループ化するロジックを実装する
    - _Requirements: 2.2, 2.4_

  - [x] 4.2 OHLC計算ロジックを実装
    - 各グループでopen、high、low、closeを正しく計算する
    - volumeの合計を計算する
    - _Requirements: 2.4, 2.5_

  - [x] 4.3 データ変換ユーティリティを実装
    - ohlcToChartData関数を実装し、OHLCDataをChartDataに変換する
    - _Requirements: 2.3_

- [x] 5. LoadingSpinnerコンポーネントの実装
  - `components/LoadingSpinner.tsx`を作成する
  - Tailwind CSSでスピナーアニメーションをスタイリングする
  - オプショナルなメッセージ表示機能を実装する
  - _Requirements: 1.3_

- [x] 6. ErrorDisplayコンポーネントの実装
  - `components/ErrorDisplay.tsx`を作成する
  - エラーメッセージと再試行ボタンを含むUIを実装する
  - Tailwind CSSでエラー表示をスタイリングする
  - ARIA属性を設定してアクセシビリティを確保する
  - _Requirements: 1.4, 7.5_

- [x] 7. TimeframeSelectorコンポーネントの実装
  - `components/TimeframeSelector.tsx`を作成する
  - 7つの時間足ボタン（1min, 5min, 15min, 30min, 1h, 4h, 1d）を実装する
  - 現在選択中の時間足を視覚的に強調表示する
  - レスポンシブなボタンサイズを実装する（モバイルで大きく）
  - キーボードナビゲーションに対応する
  - _Requirements: 2.1, 4.3, 7.4_

- [x] 8. BitcoinChartコンポーネントの実装
  - [x] 8.1 基本的なチャートコンポーネントを作成
    - `components/BitcoinChart.tsx`を作成する
    - lightweight-chartsをインポートし、チャートインスタンスを初期化する
    - useRefでチャートコンテナとインスタンスを保持する
    - _Requirements: 1.2, 3.1_

  - [x] 8.2 チャート設定とデータ表示を実装
    - チャートオプション（レイアウト、グリッド、タイムスケール）を設定する
    - ラインシリーズを作成し、ChartDataを設定する
    - 日本語ロケールを設定する
    - _Requirements: 1.2, 3.4, 3.5_

  - [x] 8.3 レスポンシブ対応を実装
    - ResizeObserverで画面サイズ変更を検知する
    - debounce処理（200-300ms）を実装してリサイズ処理を最適化する
    - チャートサイズを自動調整する
    - _Requirements: 4.4, 5.4_

  - [x] 8.4 クリーンアップ処理を実装
    - useEffectのクリーンアップでチャートインスタンスを破棄する
    - ResizeObserverを適切に解除する
    - _Requirements: 5.3_

  - [x] 8.5 アクセシビリティ対応を実装
    - チャートコンテナに適切なrole属性を設定する
    - ARIA属性を追加する
    - _Requirements: 6.2_

- [x] 9. メインページコンポーネントの実装
  - [x] 9.1 基本的なページ構造を作成
    - `app/page.tsx`を作成する
    - 状態管理（rawData、chartData、timeframe、loading、error）を実装する
    - _Requirements: 1.1, 7.1_

  - [x] 9.2 データ読み込みロジックを実装
    - useEffectで初回マウント時にCSVデータを読み込む
    - loadCSVData関数を呼び出す
    - ローディング状態を管理する
    - エラーハンドリングを実装する
    - _Requirements: 1.1, 1.3, 1.4_

  - [x] 9.3 時間足切り替えロジックを実装
    - useEffectで時間足変更時にデータを再集計する
    - aggregateTimeframe関数を呼び出す
    - ohlcToChartData関数でChartDataに変換する
    - 同じ時間足への切り替え時は再計算をスキップする（メモ化）
    - _Requirements: 2.2, 2.3, 2.6, 5.1_

  - [x] 9.4 UIレイアウトを実装
    - LoadingSpinner、ErrorDisplay、TimeframeSelector、BitcoinChartを配置する
    - Tailwind CSSでレスポンシブレイアウトを実装する
    - 条件付きレンダリング（loading、error、data）を実装する
    - _Requirements: 4.1, 4.2, 7.1, 7.2_

- [x] 10. スタイリングとレスポンシブデザインの調整
  - Tailwind CSSでグローバルスタイルを調整する
  - PCとモバイルでのチャート高さを調整する（80vh / 60vh）
  - モバイルでのボタンサイズを調整する
  - 全体の配色と間隔を整える
  - _Requirements: 4.1, 4.2, 7.2, 7.3_

- [x] 11. パフォーマンス最適化
  - React.memoでコンポーネントの不要な再レンダリングを防止する
  - useMemoで時間足集計結果をメモ化する
  - チャート操作が60FPSで動作することを確認する
  - _Requirements: 5.1, 5.2, 5.4_

- [x] 12. 動作確認とテスト
  - 初回ロード時にチャートが正しく表示されることを確認する
  - 各時間足でチャートが正しく表示されることを確認する
  - ズーム・パン操作が滑らかに動作することを確認する
  - ツールチップが正しい情報を表示することを確認する
  - モバイルでタッチ操作が動作することを確認する
  - ローディングスピナーが表示されることを確認する
  - エラー時に適切なメッセージが表示されることを確認する
  - レスポンシブデザインが機能することを確認する
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 2.1, 2.2, 2.3, 3.1, 3.2, 3.3, 4.1, 4.2, 4.3, 4.4, 4.5_

---

## Phase 2: Technical Indicators and Advanced Features

- [x] 13. 型定義の拡張（フェーズ2）
  - `lib/types.ts`にIndicatorData、BollingerBandsData、MACDData、ChartSettings型を追加する
  - 既存の型定義を確認し、フェーズ2で必要な型をすべて定義する
  - _Requirements: 9.1, 10.1, 11.1, 12.3_

- [x] 14. EMA計算ロジックの実装
  - [x] 14.1 EMA計算関数の基本実装
    - `lib/indicators/ema.ts`を作成する
    - calculateEMA関数を実装し、指定期間のEMAを計算する
    - 最初のSMA計算ロジックを実装する
    - _Requirements: 9.1, 9.6_

  - [x] 14.2 EMA計算の最適化とエラーハンドリング
    - データ不足時の処理を実装する（空配列を返す）
    - EMA計算式を正確に実装する（乗数 = 2 / (period + 1)）
    - 計算結果をIndicatorData形式で返す
    - _Requirements: 9.7_

- [x] 15. ボリンジャーバンド計算ロジックの実装
  - `lib/indicators/bollingerBands.ts`を作成する
  - calculateBollingerBands関数を実装する
  - SMA（中央線）と標準偏差を計算する
  - 上部バンド（+2σ）と下部バンド（-2σ）を計算する
  - BollingerBandsData形式で返す
  - _Requirements: 9.3, 9.4, 9.6_

- [x] 16. MACD計算ロジックの実装
  - `lib/indicators/macd.ts`を作成する
  - calculateMACD関数を実装する
  - EMA12とEMA26を計算し、MACDライン（差分）を算出する
  - シグナルライン（MACDの9期間EMA）を計算する
  - ヒストグラム（MACD - Signal）を計算する
  - MACDData形式で返す
  - _Requirements: 10.2, 10.3, 10.4, 10.7_

- [x] 17. RSI計算ロジックの実装
  - `lib/indicators/rsi.ts`を作成する
  - calculateRSI関数を実装する
  - 価格変動から上昇幅と下降幅を計算する
  - Wilder's Smoothing Methodで平均を計算する
  - RS（相対力）とRSI値を計算する
  - IndicatorData形式で返す
  - _Requirements: 11.2, 11.7_

- [x] 18. 設定管理カスタムフックの実装
  - `hooks/useChartSettings.ts`を作成する
  - useChartSettings関数を実装する
  - デフォルト設定（すべてtrue）を定義する
  - ローカルストレージからの設定読み込みを実装する
  - 設定変更時のローカルストレージ保存を実装する
  - _Requirements: 12.9, 12.10_

- [x] 19. CandlestickChartコンポーネントの実装
  - [x] 19.1 基本的なローソク足チャートを作成
    - `components/CandlestickChart.tsx`を作成する
    - lightweight-chartsのCandlestickSeriesを使用する
    - OHLCDataを受け取り、ローソク足を描画する
    - 上昇（緑）と下降（赤）の色分けを設定する
    - _Requirements: 8.1, 8.2, 8.3_

  - [x] 19.2 EMAラインの表示機能を追加
    - EMA12とEMA26のLineSeriesを追加する
    - 設定に応じて表示/非表示を切り替える
    - 青色（EMA12）とオレンジ色（EMA26）で描画する
    - _Requirements: 9.1, 9.2, 9.6_

  - [x] 19.3 ボリンジャーバンドの表示機能を追加
    - 上部・中央・下部バンドのLineSeriesを追加する
    - AreaSeriesでバンド間を半透明で塗りつぶす
    - 設定に応じて表示/非表示を切り替える
    - _Requirements: 9.3, 9.4, 9.5, 9.6_

  - [x] 19.4 ツールチップとレスポンシブ対応
    - OHLCデータを表示するツールチップを実装する
    - ResizeObserverでチャートサイズを調整する
    - クリーンアップ処理を実装する
    - _Requirements: 8.4, 8.5_

- [x] 20. MACDChartコンポーネントの実装
  - `components/MACDChart.tsx`を作成する
  - MACDラインとシグナルラインをLineSeriesで描画する
  - ヒストグラムをHistogramSeriesで描画する
  - 正の値を緑、負の値を赤で表示する
  - ゼロラインを追加する
  - レスポンシブ対応とクリーンアップ処理を実装する
  - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5, 10.6_

- [x] 21. RSIChartコンポーネントの実装
  - `components/RSIChart.tsx`を作成する
  - RSIラインを紫色のLineSeriesで描画する
  - 70ライン（買われすぎ）、50ライン（中央値）、30ライン（売られすぎ）をPriceLineで追加する
  - 買われすぎ/売られすぎ領域を視覚的に示す
  - レスポンシブ対応とクリーンアップ処理を実装する
  - _Requirements: 11.1, 11.2, 11.3, 11.4, 11.5, 11.6_

- [x] 22. SettingsPanelコンポーネントの実装
  - [x] 22.1 基本的な設定パネルUIを作成
    - `components/SettingsPanel.tsx`を作成する
    - モーダルまたはサイドパネルのレイアウトを実装する
    - 開閉アニメーションを実装する（transition-transform）
    - 背景オーバーレイで閉じる機能を実装する
    - _Requirements: 12.1, 12.2_

  - [x] 22.2 指標表示切り替えチェックボックスを実装
    - EMA12、EMA26、ボリンジャーバンドのチェックボックスを追加する
    - MACDパネルとRSIパネルのチェックボックスを追加する
    - チェックボックス変更時にonSettingsChangeコールバックを呼び出す
    - _Requirements: 12.3, 12.4, 12.5, 12.6_

  - [x] 22.3 レスポンシブ対応
    - デスクトップ: 右側スライドイン（幅300px）
    - モバイル: 下からスライドアップ（高さ50vh）
    - ESCキーで閉じる機能を実装する
    - _Requirements: 12.1, 12.2_

- [x] 23. MultiChartContainerコンポーネントの実装
  - [x] 23.1 基本的なマルチチャートレイアウトを作成
    - `components/MultiChartContainer.tsx`を作成する
    - メインチャート、MACDチャート、RSIチャートのコンテナを配置する
    - 設定に応じて各チャートの表示/非表示を切り替える
    - _Requirements: 13.1, 13.2_

  - [x] 23.2 チャート高さの動的配分を実装
    - すべて表示時: メイン60%、MACD20%、RSI20%
    - MACDのみ非表示: メイン70%、RSI30%
    - RSIのみ非表示: メイン70%、MACD30%
    - 両方非表示: メイン100%
    - _Requirements: 13.2, 13.3, 12.7_

  - [x] 23.3 チャート間の同期を実装
    - メインチャートのタイムスケール変更を他のチャートに伝播する
    - ズーム・パン操作をすべてのチャートで同期する
    - debounce処理で過度な更新を防止する
    - _Requirements: 13.6_

- [x] 24. メインページコンポーネントの更新
  - [x] 24.1 設定管理とデータ処理の統合
    - useChartSettingsフックを使用して設定を管理する
    - 設定ボタン（歯車アイコン）を追加する
    - 設定パネルの開閉状態を管理する
    - _Requirements: 12.1, 12.2_

  - [x] 24.2 指標計算の統合
    - OHLCDataから各指標を計算する
    - useMemoで指標計算結果をメモ化する
    - 設定に応じて必要な指標のみを計算する
    - データ不足時は指標計算をスキップする
    - _Requirements: 9.6, 9.7, 10.7, 10.8, 11.7, 11.8_

  - [x] 24.3 MultiChartContainerへのデータ渡し
    - OHLCData、各指標データ、設定をMultiChartContainerに渡す
    - BitcoinChartコンポーネントをMultiChartContainerに置き換える
    - SettingsPanelコンポーネントを配置する
    - _Requirements: 13.1_

- [x] 25. スタイリングとレスポンシブデザインの調整（フェーズ2）
  - 全体のレイアウトを調整する（高さ配分）
  - 設定パネルのスタイリングを実装する
  - モバイルとデスクトップでの表示を最適化する
  - 指標の色とスタイルを調整する
  - _Requirements: 13.1, 13.2, 13.3_

- [x] 26. パフォーマンス最適化（フェーズ2）
  - 指標計算のメモ化を確認する
  - チャート同期のdebounce処理を確認する
  - 非表示指標の計算スキップを確認する
  - 時間足切り替え時のパフォーマンスを測定する（< 2秒）
  - _Requirements: 13.4, 13.5_

- [x] 27. 動作確認とテスト（フェーズ2）
  - ローソク足チャートが正しく表示されることを確認する
  - EMA12、EMA26が正しく表示されることを確認する
  - ボリンジャーバンドが正しく表示されることを確認する
  - MACDチャートが正しく表示されることを確認する
  - RSIチャートが正しく表示されることを確認する
  - 設定パネルで指標の表示/非表示を切り替えられることを確認する
  - MACDを非表示にするとRSIがメインチャート直下に表示されることを確認する
  - 設定がローカルストレージに保存されることを確認する
  - ページ再読み込み時に設定が復元されることを確認する
  - すべてのチャートでズーム・パン操作が同期することを確認する
  - モバイルとデスクトップで正しく表示されることを確認する
  - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5, 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 11.1, 11.2, 11.3, 11.4, 11.5, 11.6, 12.1, 12.2, 12.3, 12.4, 12.5, 12.6, 12.7, 12.8, 12.9, 12.10, 13.1, 13.2, 13.3, 13.4, 13.5, 13.6_

---

## Phase 2 Improvements: Chart Synchronization and UI Enhancements

- [x] 28. ページヘッダーの実装
  - [x] 28.1 ヘッダーコンポーネントの作成
    - ページ上部にアプリケーションタイトル「Bitcoin Chart Viewer」を表示する
    - タイトル、時間足セレクター、設定ボタンを含むヘッダーレイアウトを実装する
    - デスクトップ: 1行レイアウト（タイトル | セレクター | 設定ボタン）
    - モバイル: 2行レイアウト（タイトル + 設定ボタン / セレクター）
    - _Requirements: 14.6, 14.7_

  - [x] 28.2 スティッキーヘッダーの実装
    - ヘッダーを `sticky top-0 z-10` で固定する
    - スクロール時もヘッダーが表示され続けるようにする
    - 背景色を設定してチャートとの重なりを防ぐ
    - _Requirements: 14.6, 14.7_

  - [x] 28.3 レスポンシブ対応
    - デスクトップ: タイトル text-xl、ボタン標準サイズ
    - モバイル: タイトル text-lg、設定ボタン最低44x44px
    - 時間足セレクターをヘッダー内に移動する
    - _Requirements: 14.7, 14.8_

- [x] 29. チャート横軸同期の強化
  - [x] 29.1 初期表示時の横軸統一
    - すべてのチャートで同じ timeScale 設定を使用する
    - 初期表示時に全チャートで `fitContent()` を同時実行する
    - 横軸の目盛りとラベルの位置を完全に揃える
    - _Requirements: 14.1_

  - [x] 29.2 タイムスケール同期の改善
    - MultiChartContainer で TimeScale の同期ロジックを強化する
    - `subscribeVisibleTimeRangeChange` で全チャートの時間範囲を同期する
    - ズーム・パン操作時に全チャートが同じ時間範囲を表示するようにする
    - debounce 処理で過度な更新を防止する
    - _Requirements: 14.1, 14.2_

- [x] 30. クロスヘア同期の実装
  - [x] 30.1 クロスヘア同期マネージャーの作成
    - チャート間でクロスヘア位置を同期する関数を実装する
    - `subscribeCrosshairMove` イベントを使用する
    - 1つのチャートでのカーソル移動を他のチャートに伝播する
    - _Requirements: 14.3_

  - [x] 30.2 双方向クロスヘア同期の実装
    - メインチャート、MACD、RSI の各チャートからの同期を実装する
    - カーソルがチャートから離れた時にすべてのクロスヘアをクリアする
    - パフォーマンスを考慮した同期処理を実装する
    - _Requirements: 14.3_

- [x] 31. モバイル縦スクロール対応
  - [x] 31.1 レイアウト構造の調整
    - ページ全体を `min-h-screen overflow-y-auto` にする
    - チャートコンテナの高さを固定する（例: `h-[calc(100vh-120px)]`）
    - チャートコンテナ内は `overflow-hidden` にする
    - _Requirements: 14.4, 14.5_

  - [x] 31.2 タッチ操作の最適化
    - チャートエリアに `touch-action: pan-x pinch-zoom` を設定する
    - 縦スクロールは親コンテナで処理されるようにする
    - チャート内では横方向のパン・ピンチズームのみ許可する
    - _Requirements: 14.4, 14.5_

  - [x] 31.3 モバイルでの動作確認
    - 実機またはエミュレータでスクロール動作を確認する
    - チャートエリアの横幅が画面幅を超えないことを確認する
    - 縦スクロールが滑らかに動作することを確認する
    - _Requirements: 14.4, 14.5_

- [x] 32. UI配置とアクセシビリティの改善
  - [x] 32.1 設定ボタンのサイズ調整
    - モバイルで設定ボタンを最低44x44pxにする
    - タップターゲットを十分に確保する
    - ボタンの視認性を向上させる
    - _Requirements: 14.8_

  - [x] 32.2 全体的なレイアウト調整
    - ヘッダー、チャートエリア、各要素の間隔を調整する
    - デスクトップとモバイルでの表示を最適化する
    - アクセシビリティを確保する（ARIA属性、キーボード操作）
    - _Requirements: 14.6, 14.7, 14.8_

- [x] 33. 統合テストと動作確認（フェーズ2改善）
  - ページタイトルが正しく表示されることを確認する
  - ヘッダーがスクロール時も固定表示されることを確認する
  - すべてのチャートの横軸が完全に揃っていることを確認する
  - ズーム・パン操作時に全チャートが同期することを確認する
  - 1つのチャートにカーソルを合わせると他のチャートでもクロスヘアが表示されることを確認する
  - モバイルでページ全体が縦スクロール可能であることを確認する
  - モバイルでチャート内の横方向操作が正常に動作することを確認する
  - 設定ボタンがモバイルでタップしやすいことを確認する
  - デスクトップとモバイルでレイアウトが適切に表示されることを確認する
  - _Requirements: 14.1, 14.2, 14.3, 14.4, 14.5, 14.6, 14.7, 14.8_
