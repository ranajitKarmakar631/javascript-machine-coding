/**
 * Problem 11: Implement flatten()
 * Concepts: Arrays, recursion, depth control
 *
 * Question:
 * Implement a `flatten(arr, depth = Infinity)` function that flattens nested
 * arrays up to the specified `depth` (similar to `Array.prototype.flat`).
 *
 * Requirements:
 * 1. Default `depth` should be `Infinity` (fully flatten), or support any non-negative integer `depth`.
 * 2. When `depth` is `0`, return a shallow copy of `arr` without flattening.
 * 3. Do not mutate the input array.
 * 4. Handle empty arrays and mixed element types (numbers, strings, objects, etc.).
 *
 * Example:
 * flatten([1, [2, [3, [4]]]]);       // [1, 2, 3, 4]
 * flatten([1, [2, [3, [4]]]], 1);    // [1, 2, [3, [4]]]
 */

function flatten(arr, depth = Infinity) {
  return arr.flatMap((val)=> Array.isArray(val) && depth > 0 ? flatten(val , depth - 1): val);
}

// -------------------- Test Cases --------------------
function runTests() {
  const nested = [1, [2, [3, [4, 5]]], 6];

  console.log("Full flatten:", flatten(nested)); // Expected: [1, 2, 3, 4, 5, 6]
  console.log("Depth 1:", flatten(nested, 1)); // Expected: [1, 2, [3, [4, 5]], 6]
  console.log("Depth 2:", flatten(nested, 2)); // Expected: [1, 2, 3, [4, 5], 6]
  console.log("Depth 0:", flatten(nested, 0)); // Expected: [1, [2, [3, [4, 5]]], 6]
  console.log("Empty:", flatten([])); // Expected: []
}

runTests();
