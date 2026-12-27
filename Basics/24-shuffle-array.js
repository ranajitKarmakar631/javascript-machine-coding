/**
 * Problem 24: Implement Shuffle Array (Fisher-Yates)
 * Concepts: Algorithms, randomness, uniform distribution
 *
 * Question:
 * Implement `shuffle(array)` using the Fisher-Yates (Knuth) algorithm so that
 * every permutation is equally likely.
 *
 * Requirements:
 * 1. Return a new shuffled array without mutating the original array.
 * 2. Time complexity: O(n), unbiased uniform distribution.
 *
 * Example:
 * shuffle([1, 2, 3, 4, 5]);
 */

function shuffle(array) {
  // TODO: Implement Fisher-Yates shuffle on a shallow copy
}

// -------------------- Test Cases --------------------
function runTests() {
  const orig = [1, 2, 3, 4, 5];
  const res = shuffle(orig);
  console.log("Original intact:", orig);
  console.log("Shuffled:", res);
}

runTests();
