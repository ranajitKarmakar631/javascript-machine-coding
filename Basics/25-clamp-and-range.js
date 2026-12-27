/**
 * Problem 25: Implement range() and clamp()
 * Concepts: Utility functions, step iteration, boundary checks
 *
 * Question:
 * Implement two classic JS utilities:
 * 1. `clamp(value, min, max)`: Restricts `value` to be within `[min, max]`.
 * 2. `range(start, end, step = 1)`: Generates an array of numbers from `start`
 *    up to (but excluding) `end`, incrementing by `step`.
 *
 * Requirements:
 * 1. `range(5)` (single argument) should behave like `range(0, 5, 1)` -> `[0, 1, 2, 3, 4]`.
 * 2. Support negative `step` when `start > end` (e.g., `range(5, 0, -1)`).
 * 3. Guard against `step === 0` to avoid infinite loops.
 */

function clamp(value, min, max) {
  // TODO: Implement clamp
}

function range(start, end, step) {
  // TODO: Implement range
}

// -------------------- Test Cases --------------------
function runTests() {
  console.log("clamp(15, 0, 10):", clamp(15, 0, 10)); // Expected: 10
  console.log("clamp(-5, 0, 10):", clamp(-5, 0, 10)); // Expected: 0
  console.log("range(5):", range(5)); // Expected: [0, 1, 2, 3, 4]
  console.log("range(1, 10, 2):", range(1, 10, 2)); // Expected: [1, 3, 5, 7, 9]
  console.log("range(5, 0, -2):", range(5, 0, -2)); // Expected: [5, 3, 1]
}

runTests();
