/**
 * Advanced Problem 8: Build a Virtualized List
 * Concepts: Performance, viewport windowing, scroll offset math, overscan
 *
 * Question:
 * Build a Virtualized List calculator/controller that renders only the items
 * visible within a scrollable viewport (plus an overscan buffer).
 *
 * Requirements:
 * 1. Given `totalItems`, `itemHeight`, `containerHeight`, `scrollTop`, and `overscan`:
 *    - Compute `startIndex` and `endIndex` of items to render.
 *    - Compute `totalHeight` (for the spacer container) and `offsetY` (for positioning).
 * 2. Handle edge cases: `scrollTop = 0`, `scrollTop` at max scroll, empty list.
 * 3. (Bonus) Extend to support variable item heights using a prefix-sum array + binary search.
 */

class VirtualListCalculator {
  constructor({ totalItems, itemHeight, containerHeight, overscan = 3 }) {
    this.totalItems = totalItems;
    this.itemHeight = itemHeight;
    this.containerHeight = containerHeight;
    this.overscan = overscan;
  }

  getVisibleRange(scrollTop) {
    // TODO: Return { startIndex, endIndex, offsetY, totalHeight }
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const vl = new VirtualListCalculator({
    totalItems: 10000,
    itemHeight: 40,
    containerHeight: 400,
    overscan: 2,
  });

  console.log("At scrollTop=0:", vl.getVisibleRange(0));
  console.log("At scrollTop=2000:", vl.getVisibleRange(2000));
}

runTests();
