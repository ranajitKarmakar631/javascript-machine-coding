/**
 * Problem 32: Implement TTL Cache
 * Concepts: Map, expiration timestamps, timers/lazy cleanup
 *
 * Question:
 * Implement a `TTLCache` (Time-To-Live Cache) where each entry expires after
 * a specified duration.
 *
 * Requirements:
 * 1. `set(key, value, ttlMs)`: Store `value` under `key` for `ttlMs` milliseconds.
 * 2. `get(key)`: Return `value` if present and not expired; otherwise return `undefined` (and delete expired key).
 * 3. `has(key)` and `delete(key)` and `size()` (counting only non-expired keys).
 */

class TTLCache {
  constructor() {
    this.store = new Map();
  }

  set(key, value, ttlMs) {
    // TODO: Store value with expiresAt timestamp
  }

  get(key) {
    // TODO: Return value if not expired, else clean up and return undefined
  }

  has(key) {
    // TODO: Check non-expired existence
  }

  delete(key) {
    return this.store.delete(key);
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const cache = new TTLCache();
  cache.set("token", "abc", 50);
  console.log("Immediate:", cache.get("token")); // Expected: "abc"
  setTimeout(() => console.log("After TTL:", cache.get("token")), 80); // Expected: undefined
}

runTests();
