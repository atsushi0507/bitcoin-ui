# Phase-3 Requirements Document: Frontend Infrastructure Enhancement

## Introduction

Phase-3では、フロントエンドの基盤強化を目的とし、以下の3つの改善を実施します：

1. **Zustandによるチャート状態管理の改善** - 現在のuseChartSettings（React Context）をZustandに移行し、状態管理をより効率的かつスケーラブルにする
2. **設定パネルUIの強化** - インジケータの表示・非表示切り替えをわかりやすく、今後の拡張にも対応できるUIに改善
3. **チャートテーマ（ライト/ダーク）の切り替え対応** - ユーザーがライトモードとダークモードを選択できる機能を追加

これらの改善により、コードの保守性・拡張性が向上し、将来的な機能追加（MLモデルスコアの重み設定、複数時間足の組み合わせなど）にも自然に対応できる基盤が整います。

**重要:** Phase-3では新機能の追加やデータ連携は含めません。既存機能の基盤強化に集中します。

## Requirements

### Requirement 1: Zustand状態管理への移行

**User Story:** 開発者として、現在のReact Context（useChartSettings）をZustandに移行したいです。これにより、状態管理がよりシンプルになり、パフォーマンスが向上し、将来的な拡張が容易になります。

#### Acceptance Criteria

1. WHEN Zustandストアが実装される THEN システムは現在のuseChartSettingsの全機能を提供する SHALL
2. WHEN Zustandストアが実装される THEN システムは以下の状態を管理する SHALL:
   - インジケータの表示/非表示設定（EMA12, EMA26, BB, MACD, RSI）
   - チャートテーマ（light/dark）
   - その他の設定値
3. WHEN Zustandストアが実装される THEN システムは状態更新用のアクションを提供する SHALL
4. WHEN 状態が更新される THEN システムは必要なコンポーネントのみを再レンダリングする SHALL
5. WHEN Zustandストアが実装される THEN システムはlocalStorageへの永続化機能を提供する SHALL
6. WHEN ページが読み込まれる THEN システムはlocalStorageから保存された設定を復元する SHALL
7. WHEN 既存のuseChartSettingsが削除される THEN システムはすべてのコンポーネントが正常に動作する SHALL
8. WHEN Zustandストアが実装される THEN システムはTypeScriptの型安全性を保証する SHALL

### Requirement 2: 設定パネルUIの強化

**User Story:** ユーザーとして、インジケータの表示・非表示を直感的に切り替えられる改善された設定パネルを使いたいです。これにより、チャートのカスタマイズが容易になり、将来的な設定項目の追加にも対応できます。

#### Acceptance Criteria

1. WHEN 設定パネルが表示される THEN システムはサイドパネルまたはモーダル形式で表示する SHALL
2. WHEN 設定パネルが表示される THEN システムは「インジケータ設定」セクションを含む SHALL
3. WHEN インジケータ設定が表示される THEN システムは各指標（EMA12, EMA26, BB, MACD, RSI）のON/OFFトグルを表示する SHALL
4. WHEN トグルが操作される THEN システムは即座にチャート表示を更新する SHALL
5. WHEN 設定パネルが表示される THEN システムは「すべてリセット」ボタンを表示する SHALL
6. WHEN 「すべてリセット」ボタンがクリックされる THEN システムはすべての設定をデフォルト値に戻す SHALL
7. WHEN 設定パネルが表示される THEN システムは設定項目をカテゴリごとにグループ化する SHALL
8. WHEN 設定パネルが表示される THEN システムはZustandストアと双方向バインドする SHALL
9. WHEN 設定が変更される THEN システムは変更を自動的にlocalStorageに保存する SHALL
10. WHEN モバイルで設定パネルが表示される THEN システムはタップしやすいサイズのトグルを表示する SHALL
11. WHEN 設定パネルが実装される THEN システムは将来的な設定項目追加（カラー設定、線種設定など）を容易にする構造とする SHALL

### Requirement 3: チャートテーマ切り替え機能

**User Story:** ユーザーとして、チャートのテーマをライトモードとダークモードで切り替えたいです。これにより、環境や好みに応じて見やすい表示を選択できます。

#### Acceptance Criteria

1. WHEN 設定パネルが表示される THEN システムはテーマ切り替えトグル（Light/Dark）を表示する SHALL
2. WHEN ユーザーがダークモードを選択した THEN システムはチャートの背景色を暗色に変更する SHALL
3. WHEN ユーザーがダークモードを選択した THEN システムはチャートのテキスト色を明色に変更する SHALL
4. WHEN ユーザーがダークモードを選択した THEN システムはグリッド線の色を暗色に適した色に変更する SHALL
5. WHEN ユーザーがライトモードを選択した THEN システムはチャートの背景色を明色に変更する SHALL
6. WHEN テーマが切り替えられる THEN システムはすべてのチャートパネル（Candlestick, MACD, RSI）に同じテーマを適用する SHALL
7. WHEN テーマが切り替えられる THEN システムはローソク足の色（上昇/下降）を視認性の高い色に調整する SHALL
8. WHEN テーマが切り替えられる THEN システムはインジケータの線色を視認性の高い色に調整する SHALL
9. WHEN テーマ設定が変更される THEN システムは設定をlocalStorageに保存する SHALL
10. WHEN ページが読み込まれる THEN システムは保存されたテーマ設定を復元する SHALL
11. WHEN テーマが切り替えられる THEN システムは滑らかなトランジションで表示を更新する SHALL
12. WHEN ダークモードが適用される THEN システムは設定パネル自体もダークテーマで表示する SHALL

### Requirement 4: 既存機能の互換性維持

**User Story:** 開発者として、Phase-3の改善により既存機能が影響を受けないことを確認したいです。これにより、安全にリファクタリングを実施できます。

#### Acceptance Criteria

1. WHEN Zustandへの移行が完了する THEN システムは既存のすべてのチャート機能を維持する SHALL
2. WHEN 設定パネルが改善される THEN システムは既存の設定項目（インジケータの表示/非表示）を維持する SHALL
3. WHEN テーマ切り替えが追加される THEN システムは既存のチャート操作（ズーム、パン、クロスヘア）を維持する SHALL
4. WHEN Phase-3の変更が適用される THEN システムは時間足切り替え機能を維持する SHALL
5. WHEN Phase-3の変更が適用される THEN システムはチャート間の同期機能を維持する SHALL
6. WHEN Phase-3の変更が適用される THEN システムはモバイル対応を維持する SHALL
7. WHEN Phase-3の変更が適用される THEN システムは既存のテストがすべて通過する SHALL
8. WHEN Phase-3の変更が適用される THEN システムはパフォーマンスが低下しない SHALL

### Requirement 5: コード品質と保守性

**User Story:** 開発者として、Phase-3の実装により、コードの保守性と拡張性が向上することを期待します。

#### Acceptance Criteria

1. WHEN Zustandストアが実装される THEN システムは明確な責務分離を持つ SHALL
2. WHEN 設定パネルが実装される THEN システムは再利用可能なコンポーネント構造を持つ SHALL
3. WHEN テーマ機能が実装される THEN システムはテーマ定義を一元管理する SHALL
4. WHEN コードが実装される THEN システムはTypeScriptの厳密な型チェックに合格する SHALL
5. WHEN コードが実装される THEN システムは適切なコメントとドキュメントを含む SHALL
6. WHEN 新機能が追加される THEN システムは既存のコーディング規約に従う SHALL
7. WHEN Zustandストアが実装される THEN システムは将来的な状態追加を容易にする構造とする SHALL
8. WHEN 設定パネルが実装される THEN システムは将来的な設定項目追加（MLモデルスコアの重み、複数時間足の組み合わせなど）を容易にする構造とする SHALL

### Requirement 6: テストとバリデーション

**User Story:** 開発者として、Phase-3の実装が十分にテストされ、品質が保証されることを期待します。

#### Acceptance Criteria

1. WHEN Zustandストアが実装される THEN システムはストアのユニットテストを含む SHALL
2. WHEN 設定パネルが実装される THEN システムはコンポーネントのテストを含む SHALL
3. WHEN テーマ切り替えが実装される THEN システムはテーマ適用のテストを含む SHALL
4. WHEN テストが実行される THEN システムはすべてのテストが通過する SHALL
5. WHEN ビルドが実行される THEN システムはTypeScriptのコンパイルエラーがない SHALL
6. WHEN Phase-3が完了する THEN システムは手動テストガイドを提供する SHALL
7. WHEN Phase-3が完了する THEN システムは既存のテストがすべて通過する SHALL

### Supplementary Notes

- Zustandの永続化には `persist` ミドルウェアを使用する
- 設定パネルのUIはTailwind CSSで実装し、既存のデザインと統一感を持たせる
- テーマの色定義は `lib/theme.ts` などに一元管理し、保守性を高める
- ダークモードの色は lightweight-charts の推奨カラーパレットを参考にする
- 設定パネルは将来的な拡張を考慮し、セクション単位でコンポーネント化する
- Zustandストアは機能ごとにスライス分割を検討し、スケーラビリティを確保する
- 既存のuseChartSettingsからの移行は段階的に行い、動作確認しながら進める
- モバイルでの設定パネルは全画面モーダルまたはボトムシートを検討する
- テーマ切り替えはシステムの設定（prefers-color-scheme）との連携も将来的に検討可能とする
- Phase-3完了後も、既存のPhase-2機能（インジケータ表示、チャート同期など）は完全に動作する
