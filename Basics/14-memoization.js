/**
 * Problem 14: Implement Memoization
 * Concepts: Closures, caching (`Map`), higher-order functions
 *
 * Question:
 * Implement a `memoize(fn, resolver)` function that caches the return value of `fn`
 * based on its arguments.
 *
 * Requirements:
 * 1. Return a memoized function that caches results for previously seen argument combinations.
 * 2. Preserve the `this` context when invoking `fn`.
 * 3. Support multiple arguments (e.g., generate a cache key from `args`, or use an
 *    optional `resolver(...args)` function if provided).
 * 4. Ensure different argument types don't collide unnecessarily (e.g., `1` vs `"1"`).
 *
 * Example:
 * const fastAdd = memoize((a, b) => a + b);
 * fastAdd(1, 2); // computes and caches
 * fastAdd(1, 2); // returns cached 3
 */

function memoize(fn, resolver) {
  // TODO: Implement your solution here
}

// -------------------- Test Cases --------------------
function runTests() {
  let computeCount = 0;
  const slowSquare = memoize((n) => {
    computeCount++;
    return n * n;
  });

  console.log("First call:", slowSquare(5), "count:", computeCount); // Expected: 25, count: 1
  console.log("Cached call:", slowSquare(5), "count:", computeCount); // Expected: 25, count: 1
  console.log("New arg:", slowSquare(6), "count:", computeCount); // Expected: 36, count: 2

  const multiArg = memoize((a, b) => a + b);
  console.log("Multi-arg:", multiArg(1, 2), multiArg(1, 2)); // Expected: 3, 3
}

runTests();
