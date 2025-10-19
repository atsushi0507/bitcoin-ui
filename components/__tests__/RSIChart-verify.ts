/**
 * RSIChart コンポーネントの検証スクリプト
 * 
 * このスクリプトは、RSIChartコンポーネントが要件を満たしているかを検証します。
 * 
 * 検証項目:
 * 1. RSIラインが紫色で描画される
 * 2. 70ライン（買われすぎ）が表示される
 * 3. 50ライン（中央値）が表示される
 * 4. 30ライン（売られすぎ）が表示される
 * 5. レスポンシブ対応（ResizeObserver）
 * 6. クリーンアップ処理が実装されている
 * 7. アクセシビリティ対応（ARIA属性）
 */

import { readFileSync } from 'fs';
import { join } from 'path';

const RSI_CHART_PATH = join(process.cwd(), 'components', 'RSIChart.tsx');

function verifyRSIChart() {
  console.log('🔍 RSIChart コンポーネントの検証を開始します...\n');

  const content = readFileSync(RSI_CHART_PATH, 'utf-8');

  const checks = [
    {
      name: 'RSIラインが紫色（#9C27B0）で描画される',
      test: () => content.includes('#9C27B0') && content.includes("title: 'RSI'"),
    },
    {
      name: '70ライン（買われすぎ）が表示される',
      test: () => content.includes('price: 70') && content.includes('買われすぎ'),
    },
    {
      name: '50ライン（中央値）が表示される',
      test: () => content.includes('price: 50') && content.includes('中央値'),
    },
    {
      name: '30ライン（売られすぎ）が表示される',
      test: () => content.includes('price: 30') && content.includes('売られすぎ'),
    },
    {
      name: 'PriceLineで参照ラインを追加している',
      test: () => content.includes('createPriceLine') && content.match(/createPriceLine/g)!.length >= 3,
    },
    {
      name: 'Y軸の範囲が0-100に設定されている',
      test: () => content.includes('minValue: 0') && content.includes('maxValue: 100'),
    },
    {
      name: 'ResizeObserverでレスポンシブ対応している',
      test: () => content.includes('ResizeObserver') && content.includes('observe'),
    },
    {
      name: 'debounce処理が実装されている',
      test: () => content.includes('setTimeout') && content.includes('clearTimeout'),
    },
    {
      name: 'クリーンアップ処理が実装されている',
      test: () => content.includes('chart.remove()') && content.includes('unobserve'),
    },
    {
      name: 'ARIA属性が設定されている',
      test: () => content.includes('role="img"') && content.includes('aria-label'),
    },
    {
      name: 'IndicatorData型を使用している',
      test: () => content.includes('IndicatorData'),
    },
    {
      name: 'useRefでチャートインスタンスを保持している',
      test: () => content.includes('useRef') && content.includes('chartRef'),
    },
    {
      name: 'useEffectでチャートを初期化している',
      test: () => content.includes('useEffect') && content.includes('createChart'),
    },
    {
      name: 'データ更新用のuseEffectが実装されている',
      test: () => content.match(/useEffect/g)!.length >= 2,
    },
    {
      name: 'LineSeriesでRSIラインを描画している',
      test: () => content.includes('addLineSeries') && content.includes('lineWidth: 2'),
    },
  ];

  let passedCount = 0;
  let failedCount = 0;

  checks.forEach((check) => {
    const passed = check.test();
    if (passed) {
      console.log(`✅ ${check.name}`);
      passedCount++;
    } else {
      console.log(`❌ ${check.name}`);
      failedCount++;
    }
  });

  console.log(`\n📊 検証結果: ${passedCount}/${checks.length} 項目が合格`);

  if (failedCount === 0) {
    console.log('🎉 すべての検証項目に合格しました！');
    process.exit(0);
  } else {
    console.log(`⚠️  ${failedCount} 項目が不合格です。`);
    process.exit(1);
  }
}

// 検証実行
verifyRSIChart();
