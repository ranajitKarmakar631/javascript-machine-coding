/**
 * Problem 37: Memoize Async Functions
 * Concepts: Closures, Promise caching, in-flight deduplication, TTL
 *
 * Question:
 * Implement `memoizeAsync(fn, ttlMs = Infinity)` that caches the resolved
 * results of an async function and deduplicates concurrent calls with the same arguments.
 *
 * Requirements:
 * 1. Concurrent calls with the same arguments share the same in-flight Promise.
 * 2. If the Promise rejects, do NOT cache the failure (evict so future calls can retry).
 * 3. Support optional `ttlMs` expiration for cached results.
 */

function memoizeAsync(fn, ttlMs = Infinity) {
  // TODO: Implement your solution here
}

// -------------------- Test Cases --------------------
async function runTests() {
  let calls = 0;
  const fetchSquare = memoizeAsync(async (n) => {
    calls++;
    return n * n;
  }, 200);

  const [a, b] = await Promise.all([fetchSquare(4), fetchSquare(4)]);
  console.log("Values:", a, b, "Calls (expected 1):", calls);
}

runTests();
