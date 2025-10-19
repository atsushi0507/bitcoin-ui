# Manual Testing Guide - Bitcoin Chart Viewer

## Quick Start

1. **Start the development server:**
   ```bash
   npm run dev
   ```

2. **Open your browser:**
   Navigate to http://localhost:3000

3. **Follow the test scenarios below**

---

## Test Scenario 1: Initial Load (5 minutes)

### Objective
Verify that the application loads correctly and displays the chart on first visit.

### Steps
1. Open http://localhost:3000 in a fresh browser tab
2. Observe the loading process

### Expected Results
- ✅ Loading spinner appears immediately with message "データを読み込んでいます..."
- ✅ Loading spinner disappears after 1-3 seconds
- ✅ Chart displays with Bitcoin price data
- ✅ Default timeframe is "1min" (button should be highlighted)
- ✅ Chart shows a blue line (#2962FF color)
- ✅ Grid lines are visible and subtle (gray)
- ✅ No error messages appear

### Pass Criteria
All expected results are met.

---

## Test Scenario 2: Timeframe Switching (10 minutes)

### Objective
Verify that all timeframe buttons work correctly and update the chart.

### Steps
1. Click on each timeframe button in sequence:
   - 1min → 5min → 15min → 30min → 1h → 4h → 1d
2. Observe the chart update for each click
3. Note the visual feedback on buttons

### Expected Results for Each Timeframe
- ✅ Chart updates within 1 second
- ✅ Clicked button becomes highlighted (different background color)
- ✅ Previous button returns to normal state
- ✅ Chart data changes (different number of data points visible)
- ✅ No lag or freezing during switch
- ✅ No error messages

### Specific Checks
- **1min:** Most data points, detailed view
- **5min:** Fewer data points than 1min
- **15min:** Even fewer data points
- **30min:** Aggregated view
- **1h:** Hourly aggregation
- **4h:** 4-hour aggregation
- **1d:** Daily aggregation (fewest points)

### Pass Criteria
All timeframes switch smoothly with correct visual feedback.

---

## Test Scenario 3: Chart Interactions (10 minutes)

### Objective
Verify that zoom, pan, and tooltip features work correctly.

### Part A: Zoom Operations
1. Place mouse cursor over the chart
2. Scroll mouse wheel up (zoom in)
3. Scroll mouse wheel down (zoom out)
4. Repeat several times

**Expected Results:**
- ✅ Chart zooms in smoothly when scrolling up
- ✅ Chart zooms out smoothly when scrolling down
- ✅ Zoom animation is smooth (no stuttering)
- ✅ Time scale adjusts accordingly
- ✅ Price scale adjusts accordingly

### Part B: Pan Operations
1. Click and hold left mouse button on chart
2. Drag left
3. Drag right
4. Release mouse button

**Expected Results:**
- ✅ Chart pans left when dragging left
- ✅ Chart pans right when dragging right
- ✅ Pan animation is smooth
- ✅ Cursor changes to indicate dragging is possible

### Part C: Tooltip Display
1. Hover mouse over different points on the chart line
2. Move slowly along the line
3. Observe the tooltip

**Expected Results:**
- ✅ Tooltip appears when hovering over chart
- ✅ Tooltip shows date/time information
- ✅ Tooltip shows price value
- ✅ Tooltip follows cursor smoothly
- ✅ Date format is readable (e.g., "2025-08-26 02:39" or similar)
- ✅ Price is formatted with appropriate decimals

### Pass Criteria
All interactions work smoothly at 60 FPS with no lag.

---

## Test Scenario 4: Responsive Design (15 minutes)

### Objective
Verify that the application works correctly on different screen sizes.

### Part A: Desktop View (>= 768px)
1. Set browser window to 1280px width or larger
2. Observe the layout

**Expected Results:**
- ✅ Chart height is approximately 80% of viewport height
- ✅ Chart uses full width
- ✅ Timeframe buttons are standard size
- ✅ All elements are properly aligned
- ✅ No horizontal scrollbar

### Part B: Mobile View (< 768px)
1. Resize browser to 375px width (iPhone size)
   - Use Chrome DevTools: Press F12 → Click device icon → Select iPhone
2. Observe the layout

**Expected Results:**
- ✅ Chart height is approximately 60% of viewport height
- ✅ Timeframe buttons are larger (touch-friendly)
- ✅ Layout is vertical
- ✅ All buttons are easily tappable
- ✅ No horizontal scrollbar
- ✅ Text is readable

### Part C: Resize Behavior
1. Start with desktop size (1280px)
2. Slowly resize browser window to mobile size (375px)
3. Then resize back to desktop size

**Expected Results:**
- ✅ Chart resizes smoothly without flickering
- ✅ No layout breaks at any size
- ✅ Timeframe buttons adjust size appropriately
- ✅ Debounce prevents excessive redraws (smooth resizing)

### Part D: Tablet View (768px - 1024px)
1. Set browser to 768px or 1024px width
2. Test all features

**Expected Results:**
- ✅ Layout works correctly
- ✅ All features remain functional

### Pass Criteria
Application is fully functional and visually correct at all screen sizes.

---

## Test Scenario 5: Touch Interactions (Mobile Only) (10 minutes)

### Objective
Verify touch gestures work on mobile devices.

### Prerequisites
- Test on actual mobile device OR
- Use Chrome DevTools Device Mode with touch simulation

### Steps
1. Open application on mobile device or in device mode
2. Test pinch zoom:
   - Place two fingers on chart
   - Pinch outward (zoom in)
   - Pinch inward (zoom out)
3. Test swipe:
   - Swipe left on chart
   - Swipe right on chart
4. Test button taps:
   - Tap each timeframe button

**Expected Results:**
- ✅ Pinch zoom works smoothly
- ✅ Swipe panning works smoothly
- ✅ Buttons respond to taps without delay
- ✅ No accidental double-taps
- ✅ Touch targets are large enough (minimum 44x44px)

### Pass Criteria
All touch interactions work smoothly on mobile.

---

## Test Scenario 6: Error Handling (10 minutes)

### Objective
Verify that errors are handled gracefully with user-friendly messages.

### Part A: File Not Found Error
1. Stop the dev server
2. Rename the CSV file:
   ```bash
   mv public/data/bitFlyerFX_BTC_JPY.csv public/data/bitFlyerFX_BTC_JPY.csv.bak
   ```
3. Start the dev server
4. Refresh the browser

**Expected Results:**
- ✅ Error message displays clearly
- ✅ Message says something like "データファイルの読み込みに失敗しました"
- ✅ Retry button is present
- ✅ Error UI is user-friendly (not a technical stack trace)
- ✅ Background is appropriate (red/error theme)

5. Click the retry button

**Expected Results:**
- ✅ Page reloads
- ✅ Error persists (since file is still missing)

6. Restore the file:
   ```bash
   mv public/data/bitFlyerFX_BTC_JPY.csv.bak public/data/bitFlyerFX_BTC_JPY.csv
   ```
7. Click retry button again

**Expected Results:**
- ✅ Page reloads
- ✅ Chart loads successfully

### Part B: Invalid CSV Format (Optional - Advanced)
1. Create a backup of the CSV file
2. Edit the CSV file to corrupt it (remove headers or add invalid data)
3. Refresh the browser

**Expected Results:**
- ✅ Error message displays
- ✅ Message indicates parsing/format issue
- ✅ Application doesn't crash

4. Restore the original CSV file

### Pass Criteria
Errors are caught and displayed with user-friendly messages.

---

## Test Scenario 7: Performance Testing (15 minutes)

### Objective
Verify that the application performs well with large datasets.

### Part A: Initial Load Performance
1. Open Chrome DevTools (F12)
2. Go to Performance tab
3. Click Record button
4. Refresh the page
5. Wait for chart to load
6. Stop recording
7. Analyze the results

**Expected Results:**
- ✅ Initial load completes in < 3 seconds
- ✅ No long tasks (> 50ms) during load
- ✅ Frame rate stays near 60 FPS
- ✅ Memory usage is reasonable (< 100MB)

### Part B: Timeframe Switch Performance
1. Keep Performance tab open
2. Start recording
3. Click through all timeframes: 1min → 5min → 15min → 30min → 1h → 4h → 1d
4. Stop recording
5. Analyze the results

**Expected Results:**
- ✅ Each switch completes in < 1 second
- ✅ Frame rate stays near 60 FPS
- ✅ No memory leaks (memory returns to baseline)

### Part C: Chart Interaction Performance
1. Start recording in Performance tab
2. Zoom in and out 10 times
3. Pan left and right 10 times
4. Stop recording
5. Analyze the results

**Expected Results:**
- ✅ Frame rate stays at 60 FPS during interactions
- ✅ No dropped frames
- ✅ Smooth animations

### Part D: Memory Leak Test
1. Open Chrome DevTools Memory tab
2. Take a heap snapshot (baseline)
3. Switch timeframes 20 times
4. Take another heap snapshot
5. Compare the two snapshots

**Expected Results:**
- ✅ Memory increase is minimal (< 10MB)
- ✅ No significant memory leaks
- ✅ Chart instances are properly cleaned up

### Pass Criteria
Application maintains 60 FPS and has no memory leaks.

---

## Test Scenario 8: Accessibility Testing (10 minutes)

### Objective
Verify that the application is accessible to users with disabilities.

### Part A: Keyboard Navigation
1. Close DevTools
2. Click in the address bar (to reset focus)
3. Press Tab key repeatedly
4. Observe focus moving through elements

**Expected Results:**
- ✅ Tab key moves focus to timeframe buttons
- ✅ Focus indicator is visible (outline or highlight)
- ✅ All interactive elements are reachable via keyboard
- ✅ Tab order is logical (left to right, top to bottom)

5. When a timeframe button is focused, press Enter or Space

**Expected Results:**
- ✅ Timeframe changes
- ✅ Chart updates

### Part B: ARIA Attributes
1. Open Chrome DevTools
2. Inspect the chart container element
3. Check for ARIA attributes

**Expected Results:**
- ✅ Chart has `role="img"` attribute
- ✅ Chart has `aria-label` with timeframe information
- ✅ Chart has `aria-describedby` pointing to description

4. Inspect timeframe buttons

**Expected Results:**
- ✅ Buttons have appropriate labels
- ✅ Selected button has `aria-pressed="true"` or similar

### Part C: Lighthouse Accessibility Audit
1. Open Chrome DevTools
2. Go to Lighthouse tab
3. Select "Accessibility" category
4. Click "Analyze page load"
5. Review the results

**Expected Results:**
- ✅ Accessibility score is 90 or higher
- ✅ No critical accessibility issues
- ✅ Color contrast is sufficient

### Pass Criteria
Application is keyboard-navigable and has proper ARIA attributes.

---

## Test Scenario 9: Cross-Browser Testing (20 minutes)

### Objective
Verify that the application works correctly in different browsers.

### Browsers to Test
- Chrome/Chromium
- Firefox
- Safari (macOS only)
- Edge

### For Each Browser
1. Open the application
2. Perform basic functionality tests:
   - Initial load
   - Timeframe switching (test 2-3 timeframes)
   - Zoom and pan
   - Tooltip display
3. Note any differences or issues

**Expected Results:**
- ✅ Application loads correctly
- ✅ All features work as expected
- ✅ Visual appearance is consistent
- ✅ No console errors

### Pass Criteria
Application works correctly in all major browsers.

---

## Test Scenario 10: Visual Regression Testing (10 minutes)

### Objective
Verify that the visual design matches requirements.

### Checks
1. **Color Scheme:**
   - ✅ Light theme is used
   - ✅ Chart line is blue (#2962FF)
   - ✅ Grid lines are gray (#e1e1e1)
   - ✅ Background is white (#ffffff)

2. **Typography:**
   - ✅ Text is readable
   - ✅ Font sizes are appropriate
   - ✅ Japanese text displays correctly

3. **Spacing:**
   - ✅ Consistent padding and margins
   - ✅ Elements are properly aligned
   - ✅ No overlapping elements

4. **Layout:**
   - ✅ Single-page design (no header/navigation)
   - ✅ Timeframe selector at top
   - ✅ Chart fills remaining space
   - ✅ Clean, professional appearance

### Pass Criteria
Visual design matches requirements and looks professional.

---

## Summary Checklist

After completing all test scenarios, verify:

- [ ] Initial load works correctly
- [ ] All 7 timeframes work correctly
- [ ] Zoom operations are smooth
- [ ] Pan operations are smooth
- [ ] Tooltip displays correct information
- [ ] Responsive design works on all screen sizes
- [ ] Touch interactions work on mobile
- [ ] Loading spinner displays correctly
- [ ] Error handling works correctly
- [ ] Performance is acceptable (60 FPS, < 3s load)
- [ ] Keyboard navigation works
- [ ] ARIA attributes are present
- [ ] Works in all major browsers
- [ ] Visual design is correct

---

## Reporting Issues

If you find any issues during testing, document them with:

1. **Issue Title:** Brief description
2. **Severity:** Critical / High / Medium / Low
3. **Steps to Reproduce:** Detailed steps
4. **Expected Result:** What should happen
5. **Actual Result:** What actually happened
6. **Screenshots:** If applicable
7. **Browser/Device:** Where the issue occurred
8. **Console Errors:** Any errors in browser console

---

## Quick Test (5 minutes)

If you're short on time, perform this quick smoke test:

1. ✅ Open http://localhost:3000
2. ✅ Verify chart loads
3. ✅ Click 3 different timeframes
4. ✅ Zoom in and out
5. ✅ Pan left and right
6. ✅ Resize browser window
7. ✅ Check for console errors (F12)

If all these pass, the application is likely working correctly.

---

## Automated Testing Commands

```bash
# Verify build
node scripts/verify-build.js

# Type check
npx tsc --noEmit

# Build for production
npm run build

# Start production server
npm start
```

---

## Notes

- Test in a clean browser profile or incognito mode to avoid cache issues
- Clear browser cache if you encounter unexpected behavior
- Check browser console (F12) for any errors or warnings
- Take screenshots of any issues for documentation
- Test with realistic data (the provided CSV file has 17,000+ data points)

---

## Test Environment

- **Node.js Version:** 20+
- **Browser Versions:** Latest stable
- **Screen Resolutions:** 375px (mobile), 768px (tablet), 1280px (desktop)
- **Data File:** public/data/bitFlyerFX_BTC_JPY.csv (1.72 MB, 17,183 data points)

---

## Success Criteria

The application passes testing if:
- All test scenarios pass
- No critical or high-severity issues
- Performance meets targets (60 FPS, < 3s load)
- Works in all major browsers
- Accessible via keyboard
- Responsive on all screen sizes
