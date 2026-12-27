/**
 * Problem 20: Implement Array Chunking
 * Concepts: Arrays, slicing, edge-case validation
 *
 * Question:
 * Implement `chunk(array, size)` that splits an array into groups of length `size`.
 *
 * Requirements:
 * 1. Return a new 2D array without mutating the input array.
 * 2. If `array` cannot be split evenly, the final chunk holds the remaining elements.
 * 3. If `size <= 0` or `array` is empty, return `[]`.
 *
 * Example:
 * chunk([1, 2, 3, 4, 5], 2); // [[1, 2], [3, 4], [5]]
 */

function chunk(array, size = 1) {
  // TODO: Implement your solution here
}

// -------------------- Test Cases --------------------
function runTests() {
  console.log("Size 2:", chunk([1, 2, 3, 4, 5], 2)); // Expected: [[1, 2], [3, 4], [5]]
  console.log("Size 3:", chunk([1, 2, 3, 4], 3)); // Expected: [[1, 2, 3], [4]]
  console.log("Empty:", chunk([], 2)); // Expected: []
  console.log("Size 0:", chunk([1, 2], 0)); // Expected: []
}

runTests();
