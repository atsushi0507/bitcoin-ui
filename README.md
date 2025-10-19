# Bitcoin Chart Viewer

Interactive Bitcoin price chart viewer with multiple timeframes.

## Tech Stack

- **Framework:** Next.js 15+ (App Router)
- **Language:** TypeScript 5+
- **Styling:** Tailwind CSS 3+
- **Chart Library:** lightweight-charts 4+
- **CSV Parsing:** Papa Parse 5+

## Getting Started

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build

```bash
npm run build
npm start
```

### Type Checking

```bash
npx tsc --noEmit
```

## Project Structure

```
app/                    # Next.js App Router pages
├── page.tsx           # Main page component
├── layout.tsx         # Root layout
└── globals.css        # Global styles

components/            # React components
├── BitcoinChart.tsx   # Chart display component
├── TimeframeSelector.tsx  # Timeframe selector UI
├── LoadingSpinner.tsx     # Loading indicator
└── ErrorDisplay.tsx       # Error display

lib/                   # Business logic and utilities
├── types.ts           # TypeScript type definitions
├── csvParser.ts       # CSV loading and parsing
├── timeframeAggregator.ts  # Timeframe aggregation logic
└── chartUtils.ts      # Chart utilities

public/data/           # Static data files
└── bitFlyerFX_BTC_JPY.csv  # Bitcoin price data
```

## Features

- CSV-based Bitcoin price data visualization
- Multiple timeframes (1min, 5min, 15min, 30min, 1h, 4h, 1d)
- Interactive chart operations (zoom, pan, tooltip)
- Responsive design (PC and mobile)
- Performance optimized for 5000+ data points

## Data Source

The application reads Bitcoin price data from `/data/bitFlyerFX_BTC_JPY.csv` (bitFlyer FX BTC/JPY).

## Testing

### Quick Verification (5 minutes)

```bash
# Run automated tests
bash scripts/quick-test.sh

# If all pass, open browser and verify basic functionality
```

### Comprehensive Testing

For detailed testing instructions, see:

- **MANUAL_TESTING_GUIDE.md** - Step-by-step testing guide with 10 test scenarios
- **TEST_VERIFICATION.md** - Comprehensive test checklist with 50+ test cases
- **TEST_EXECUTION_REPORT.md** - Detailed test report and results
- **TESTING_SUMMARY.md** - High-level testing overview

### Automated Scripts

```bash
# Build verification
node scripts/verify-build.js

# Quick smoke test
bash scripts/quick-test.sh

# Type checking
npx tsc --noEmit
```

## Project Status

✅ **All implementation tasks complete (12/12)**

- ✅ Project setup and configuration
- ✅ Type definitions
- ✅ CSV parser with validation
- ✅ Timeframe aggregation logic
- ✅ All UI components (Chart, Selector, Loading, Error)
- ✅ Main page with state management
- ✅ Responsive design and styling
- ✅ Performance optimizations
- ✅ Comprehensive testing documentation

**Current Phase:** Ready for manual testing and deployment

## Performance Targets

- Initial load: < 3 seconds (with 17,000+ data points)
- Timeframe switching: < 1 second
- Chart interactions: 60 FPS
- Memory efficient with proper cleanup

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest, macOS)
- Edge (latest)

## Accessibility

- Keyboard navigation support
- ARIA attributes for screen readers
- Touch-friendly mobile interface
- Responsive design for all screen sizes
