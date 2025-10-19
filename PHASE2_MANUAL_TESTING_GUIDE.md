# Phase 2 Manual Testing Guide

This guide provides step-by-step instructions for manually testing all Phase 2 features of the Bitcoin Chart Viewer application.

## Prerequisites

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Open your browser to `http://localhost:3000`

3. Open browser DevTools (F12) to check console for errors

---

## Test 1: Candlestick Chart Display ✓

**Requirement:** 8.1, 8.2, 8.3

### Steps:
1. Load the application
2. Observe the main chart area

### Expected Results:
- ✅ Chart displays candlesticks (not just a line)
- ✅ Green candlesticks for upward movement (close > open)
- ✅ Red candlesticks for downward movement (close < open)
- ✅ Each candlestick shows body (open-close) and wicks (high-low)
- ✅ Candlesticks are clearly visible and properly sized

### How to Verify:
- Zoom in on a few candlesticks to see the OHLC structure clearly
- Look for color differentiation between up and down candles

---

## Test 2: EMA12 and EMA26 Display ✓

**Requirement:** 9.1, 9.2, 9.6

### Steps:
1. Load the application
2. Look for two smooth lines overlaying the candlesticks
3. Hover over the lines to see tooltips

### Expected Results:
- ✅ Blue line (EMA12) is visible on the chart
- ✅ Orange line (EMA26) is visible on the chart
- ✅ EMA12 reacts faster to price changes than EMA26
- ✅ Lines are smooth and continuous
- ✅ Lines follow the general price trend

### How to Verify:
- EMA12 should be more responsive to recent price changes
- EMA26 should be smoother and lag behind EMA12
- Both lines should cross the candlesticks at various points

---

## Test 3: Bollinger Bands Display ✓

**Requirement:** 9.3, 9.4, 9.5, 9.6

### Steps:
1. Load the application
2. Look for three lines and a shaded area around the candlesticks

### Expected Results:
- ✅ Three lines visible: upper band, middle band (SMA20), lower band
- ✅ Shaded area between upper and lower bands
- ✅ Bands expand during high volatility
- ✅ Bands contract during low volatility
- ✅ Price typically stays within the bands

### How to Verify:
- Find periods of high volatility - bands should be wider
- Find periods of low volatility - bands should be narrower
- Middle line should be the 20-period moving average

---

## Test 4: MACD Chart Display ✓

**Requirement:** 10.1, 10.2, 10.3, 10.4, 10.5, 10.6

### Steps:
1. Load the application
2. Look below the main candlestick chart for the MACD panel

### Expected Results:
- ✅ MACD panel is visible below the main chart
- ✅ Blue line (MACD line) is visible
- ✅ Red line (Signal line) is visible
- ✅ Histogram bars are visible (green for positive, red for negative)
- ✅ Zero line is visible as a reference
- ✅ MACD and Signal lines cross at various points

### How to Verify:
- MACD panel should take approximately 20% of the total height
- Histogram bars should change color at the zero line
- When MACD crosses above Signal, it's a bullish signal
- When MACD crosses below Signal, it's a bearish signal

---

## Test 5: RSI Chart Display ✓

**Requirement:** 11.1, 11.2, 11.3, 11.4, 11.5, 11.6

### Steps:
1. Load the application
2. Look below the MACD panel for the RSI panel

### Expected Results:
- ✅ RSI panel is visible below the MACD chart
- ✅ Purple RSI line is visible
- ✅ Three horizontal reference lines: 70 (overbought), 50 (middle), 30 (oversold)
- ✅ RSI values range between 0 and 100
- ✅ RSI line crosses the reference lines at various points

### How to Verify:
- RSI panel should take approximately 20% of the total height
- When RSI > 70, the asset is considered overbought
- When RSI < 30, the asset is considered oversold
- RSI should oscillate between 0 and 100

---

## Test 6: Settings Panel Toggle ✓

**Requirement:** 12.1, 12.2, 12.3, 12.4, 12.5, 12.6

### Steps:
1. Load the application
2. Click the settings button (gear icon) in the top-right corner
3. Settings panel should slide in from the right (desktop) or bottom (mobile)

### Expected Results:
- ✅ Settings panel opens smoothly with animation
- ✅ Five checkboxes are visible:
  - Show EMA12
  - Show EMA26
  - Show Bollinger Bands
  - Show MACD
  - Show RSI
- ✅ All checkboxes are checked by default
- ✅ Panel has a close button or overlay to dismiss

### Test Each Toggle:

#### 6a. Toggle EMA12
1. Uncheck "Show EMA12"
2. **Expected:** Blue EMA12 line disappears from main chart
3. Check "Show EMA12" again
4. **Expected:** Blue EMA12 line reappears

#### 6b. Toggle EMA26
1. Uncheck "Show EMA26"
2. **Expected:** Orange EMA26 line disappears from main chart
3. Check "Show EMA26" again
4. **Expected:** Orange EMA26 line reappears

#### 6c. Toggle Bollinger Bands
1. Uncheck "Show Bollinger Bands"
2. **Expected:** All three Bollinger Band lines and shaded area disappear
3. Check "Show Bollinger Bands" again
4. **Expected:** Bollinger Bands reappear

#### 6d. Toggle MACD
1. Uncheck "Show MACD"
2. **Expected:** MACD panel disappears completely
3. **Expected:** RSI panel moves up to be directly below main chart
4. **Expected:** Main chart and RSI chart resize to fill the space
5. Check "Show MACD" again
6. **Expected:** MACD panel reappears between main chart and RSI

#### 6e. Toggle RSI
1. Uncheck "Show RSI"
2. **Expected:** RSI panel disappears completely
3. **Expected:** Main chart and MACD chart resize to fill the space
4. Check "Show RSI" again
5. **Expected:** RSI panel reappears below MACD

#### 6f. Toggle Both MACD and RSI
1. Uncheck both "Show MACD" and "Show RSI"
2. **Expected:** Both panels disappear
3. **Expected:** Main chart expands to fill entire height (100%)
4. Check both again
5. **Expected:** Both panels reappear with proper height distribution

---

## Test 7: MACD Hide Layout Adjustment ✓

**Requirement:** 12.7

### Steps:
1. Open settings panel
2. Uncheck "Show MACD" only (keep RSI checked)
3. Observe the layout

### Expected Results:
- ✅ MACD panel is completely hidden
- ✅ RSI panel is directly below the main candlestick chart
- ✅ No empty space where MACD was
- ✅ Main chart takes approximately 70% height
- ✅ RSI chart takes approximately 30% height
- ✅ Charts remain synchronized

---

## Test 8: Settings Persistence in LocalStorage ✓

**Requirement:** 12.9

### Steps:
1. Open settings panel
2. Uncheck "Show EMA12" and "Show MACD"
3. Close settings panel
4. Open browser DevTools → Application/Storage → Local Storage
5. Look for key `chartSettings`

### Expected Results:
- ✅ `chartSettings` key exists in localStorage
- ✅ Value is a JSON object with structure:
  ```json
  {
    "showEMA12": false,
    "showEMA26": true,
    "showBollingerBands": true,
    "showMACD": false,
    "showRSI": true
  }
  ```
- ✅ Values match your current settings

---

## Test 9: Settings Restoration on Page Reload ✓

**Requirement:** 12.10

### Steps:
1. Configure custom settings (e.g., hide EMA12 and MACD)
2. Verify the changes are visible
3. Refresh the page (F5 or Ctrl+R)
4. Wait for page to fully load

### Expected Results:
- ✅ Page loads with your previous settings
- ✅ EMA12 is still hidden
- ✅ MACD panel is still hidden
- ✅ Other indicators remain as configured
- ✅ No flash of default settings before restoration

### Additional Test:
1. Open settings panel
2. Verify checkboxes match the restored state
3. Clear localStorage (DevTools → Application → Clear Storage)
4. Refresh page
5. **Expected:** All settings reset to default (all checked)

---

## Test 10: Chart Synchronization (Zoom/Pan) ✓

**Requirement:** 13.6

### Steps:
1. Ensure all three charts are visible (main, MACD, RSI)
2. Perform zoom operations on the main chart
3. Perform pan operations on the main chart

### Test 10a: Zoom Synchronization
1. Use mouse wheel to zoom in on the main chart
2. **Expected:** All three charts zoom in together
3. **Expected:** Same time range visible on all charts
4. Use mouse wheel to zoom out
5. **Expected:** All three charts zoom out together

### Test 10b: Pan Synchronization
1. Click and drag left/right on the main chart
2. **Expected:** All three charts pan together
3. **Expected:** Same time period visible on all charts
4. Try panning on MACD chart
5. **Expected:** Main and RSI charts follow
6. Try panning on RSI chart
7. **Expected:** Main and MACD charts follow

### Test 10c: Time Alignment
1. Hover over a specific candlestick on the main chart
2. Note the timestamp
3. Hover over the same horizontal position on MACD chart
4. **Expected:** Same timestamp shown
5. Hover over the same horizontal position on RSI chart
6. **Expected:** Same timestamp shown

---

## Test 11: Responsive Design ✓

**Requirement:** 13.1, 13.2, 13.3

### Test 11a: Desktop View (>= 768px)
1. Open application in desktop browser (full screen)
2. Observe layout

**Expected Results:**
- ✅ Charts fill the full width of the viewport
- ✅ Main chart: ~60% height
- ✅ MACD chart: ~20% height
- ✅ RSI chart: ~20% height
- ✅ Settings panel slides in from right side (width ~300px)
- ✅ Settings button visible in top-right
- ✅ Timeframe selector buttons are standard size
- ✅ All text is readable
- ✅ No horizontal scrolling

### Test 11b: Mobile View (< 768px)
1. Open DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Select a mobile device (e.g., iPhone 12)
4. Observe layout

**Expected Results:**
- ✅ Charts fill the full width of the screen
- ✅ Height distribution remains proportional
- ✅ Settings panel slides up from bottom (height ~50vh)
- ✅ Settings button still accessible
- ✅ Timeframe selector buttons are larger (easier to tap)
- ✅ All charts remain functional
- ✅ Touch gestures work (pinch zoom, swipe pan)
- ✅ No horizontal scrolling
- ✅ Text remains readable

### Test 11c: Tablet View (768px - 1024px)
1. Set viewport to tablet size (e.g., iPad)
2. Test in both portrait and landscape

**Expected Results:**
- ✅ Layout adapts smoothly
- ✅ Charts remain functional
- ✅ Settings panel behavior appropriate for screen size
- ✅ Touch interactions work

### Test 11d: Window Resize
1. Start with desktop view
2. Slowly resize browser window from wide to narrow
3. Observe layout changes

**Expected Results:**
- ✅ Charts resize smoothly without breaking
- ✅ No layout jumps or flickers
- ✅ Breakpoints transition smoothly
- ✅ All functionality remains intact

---

## Test 12: Timeframe Switching with Indicators ✓

**Requirement:** 13.4, 13.5

### Steps:
1. Load application with default 1min timeframe
2. Observe all indicators
3. Switch to 5min timeframe
4. Observe indicators update
5. Switch to 1h timeframe
6. Observe indicators update

### Expected Results:
- ✅ All indicators recalculate for new timeframe
- ✅ Calculation completes in < 2 seconds
- ✅ No visual glitches during update
- ✅ EMA lines adjust to new timeframe
- ✅ Bollinger Bands adjust to new timeframe
- ✅ MACD values recalculate
- ✅ RSI values recalculate
- ✅ Chart synchronization maintained

### Performance Check:
1. Open DevTools → Console
2. Switch between timeframes
3. Check for any error messages
4. Verify smooth transitions

---

## Test 13: Error Handling and Edge Cases ✓

### Test 13a: Insufficient Data for Indicators
1. If possible, test with a small dataset (< 26 data points)
2. **Expected:** Indicators that need more data don't display
3. **Expected:** No errors in console
4. **Expected:** Charts still function

### Test 13b: Settings Panel Keyboard Navigation
1. Open settings panel
2. Press Tab key to navigate through checkboxes
3. Press Space to toggle checkboxes
4. Press Escape to close panel

**Expected Results:**
- ✅ Tab navigation works
- ✅ Space toggles checkboxes
- ✅ Escape closes panel
- ✅ Focus indicators visible

### Test 13c: Multiple Rapid Toggles
1. Open settings panel
2. Rapidly toggle indicators on/off multiple times
3. **Expected:** No errors
4. **Expected:** Charts update correctly
5. **Expected:** No memory leaks

---

## Test 14: Visual Quality Check ✓

### Steps:
1. Load application
2. Examine overall visual appearance

### Expected Results:
- ✅ Colors are consistent and professional
- ✅ Charts are crisp and clear (no blurriness)
- ✅ Text is readable at all sizes
- ✅ Spacing and padding are consistent
- ✅ No visual artifacts or rendering issues
- ✅ Animations are smooth (60 FPS)
- ✅ Loading states are clear
- ✅ No layout shift during load

---

## Test 15: Performance Check ✓

**Requirement:** 13.4, 13.5

### Steps:
1. Open DevTools → Performance tab
2. Start recording
3. Switch timeframes
4. Toggle indicators
5. Zoom and pan
6. Stop recording

### Expected Results:
- ✅ Frame rate stays at ~60 FPS during interactions
- ✅ No long tasks (> 50ms)
- ✅ Timeframe switch completes in < 2 seconds
- ✅ Indicator calculations don't block UI
- ✅ Memory usage is stable (no leaks)

---

## Test 16: Cross-Browser Compatibility ✓

Test the application in multiple browsers:

### Chrome/Edge (Chromium)
- ✅ All features work
- ✅ Charts render correctly
- ✅ Settings persist

### Firefox
- ✅ All features work
- ✅ Charts render correctly
- ✅ Settings persist

### Safari (if available)
- ✅ All features work
- ✅ Charts render correctly
- ✅ Settings persist

---

## Test 17: Accessibility Check ✓

### Steps:
1. Use keyboard only (no mouse)
2. Navigate through the application

### Expected Results:
- ✅ Can reach settings button with Tab
- ✅ Can open settings with Enter/Space
- ✅ Can navigate checkboxes with Tab
- ✅ Can toggle with Space
- ✅ Can close settings with Escape
- ✅ Focus indicators are visible
- ✅ Screen reader announces changes (if available)

---

## Summary Checklist

Use this quick checklist to verify all tests:

- [ ] 1. Candlestick chart displays correctly
- [ ] 2. EMA12 and EMA26 display correctly
- [ ] 3. Bollinger Bands display correctly
- [ ] 4. MACD chart displays correctly
- [ ] 5. RSI chart displays correctly
- [ ] 6. Settings panel toggles all indicators
- [ ] 7. MACD hide adjusts layout correctly
- [ ] 8. Settings persist in localStorage
- [ ] 9. Settings restore on page reload
- [ ] 10. Charts synchronize zoom/pan
- [ ] 11. Responsive design works (desktop/mobile/tablet)
- [ ] 12. Timeframe switching updates indicators
- [ ] 13. Error handling works
- [ ] 14. Visual quality is high
- [ ] 15. Performance is acceptable
- [ ] 16. Cross-browser compatibility
- [ ] 17. Accessibility features work

---

## Reporting Issues

If you find any issues during testing:

1. Note the test number and description
2. Describe what you expected vs. what happened
3. Include browser and device information
4. Take screenshots if applicable
5. Check browser console for errors
6. Note steps to reproduce

---

## Success Criteria

All tests should pass with:
- ✅ No console errors
- ✅ Smooth 60 FPS performance
- ✅ Correct visual appearance
- ✅ All features functional
- ✅ Settings persist correctly
- ✅ Responsive design works
- ✅ Charts synchronize properly

**Status: Ready for Manual Testing** 🎉
