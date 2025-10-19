# Technology Stack

## Core Technologies

- **Framework:** Next.js 15+ (App Router)
- **Language:** TypeScript 5+
- **Styling:** Tailwind CSS 3+
- **Chart Library:** lightweight-charts 4+
- **CSV Parsing:** Papa Parse 5+
- **Build Tool:** Turbopack (Next.js default)

## Key Dependencies

```json
{
  "dependencies": {
    "next": "^15.0.0",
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
    "tailwindcss": "^3.0.0"
  }
}
```

## Common Commands

### Development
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

### Type Checking
```bash
npx tsc --noEmit
```

## Architecture Principles

- **Layer Separation:** データ層・ビジネスロジック層・プレゼンテーション層を明確に分離
- **Type Safety:** TypeScriptの厳密な型定義で実装時のエラーを防止
- **Single Responsibility:** 各コンポーネント・関数は単一の責務のみを持つ
- **Client-Side Only:** CSVデータはフロントエンドで `fetch('/data/bitFlyerFX_BTC_JPY.csv')` により読み込む（SSR/SSG不要）

## Browser Compatibility

モダンブラウザ（Chrome, Firefox, Safari, Edge）、ES2020+ features使用
