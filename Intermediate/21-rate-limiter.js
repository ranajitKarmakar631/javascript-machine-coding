/**
 * Problem 21: Rate Limiter
 * Concepts: Queue, timestamps, sliding window / token bucket
 *
 * Question:
 * Implement a `RateLimiter` (e.g., sliding window or token bucket) that limits
 * how many requests a client/key can make within a given time window.
 *
 * Requirements:
 * 1. `constructor(maxRequests, windowMs)`: Allow up to `maxRequests` within `windowMs`.
 * 2. `isAllowed(clientId)`: Return `true` if the request is allowed (and record it),
 *    or `false` if the limit has been reached.
 * 3. Automatically prune expired timestamps outside the current window.
 * 4. (Bonus) Implement `getRemaining(clientId)` or an async `schedule(fn)` queue.
 *
 * Example:
 * const limiter = new RateLimiter(3, 1000); // 3 requests per second
 */

class RateLimiter {
  constructor(maxRequests, windowMs) {
    // TODO: Initialize storage
  }

  isAllowed(clientId) {
    // TODO: Implement sliding window check
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const limiter = new RateLimiter(2, 100);
  console.log("Req 1:", limiter.isAllowed("user-1")); // Expected: true
  console.log("Req 2:", limiter.isAllowed("user-1")); // Expected: true
  console.log("Req 3:", limiter.isAllowed("user-1")); // Expected: false
  console.log("Other user:", limiter.isAllowed("user-2")); // Expected: true

  setTimeout(() => {
    console.log("After window:", limiter.isAllowed("user-1")); // Expected: true
  }, 120);
}

runTests();
