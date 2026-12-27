/**
 * Advanced Problem 3: Build an API Caching Layer
 * Concepts: Cache invalidation, TTL expiration, request deduplication (in-flight sharing)
 *
 * Question:
 * Build an API Caching Layer that caches responses with TTL and deduplicates
 * concurrent identical requests.
 *
 * Requirements:
 * 1. `fetchWithCache(key, fetcher, { ttlMs })`:
 *    - If a fresh (non-expired) cached value exists, return it immediately.
 *    - If a request for the same `key` is already in-flight, return the same Promise
 *      instead of firing a duplicate network call.
 * 2. `invalidate(keyOrPrefix)`: Manually invalidate a specific key or prefix.
 * 3. `clear()`: Clear the entire cache.
 */

class APICache {
  constructor({ defaultTTL = 5000 } = {}) {
    this.defaultTTL = defaultTTL;
    this.cache = new Map();
    this.inFlight = new Map();
  }

  async fetchWithCache(key, fetcher, options = {}) {
    // TODO: Implement cache lookup, in-flight deduplication, and TTL storage
  }

  invalidate(key) {
    // TODO: Remove key from cache
  }

  clear() {
    this.cache.clear();
  }
}

// -------------------- Test Cases --------------------
async function runTests() {
  const apiCache = new APICache({ defaultTTL: 100 });
  let networkCalls = 0;
  const fetcher = async () => {
    networkCalls++;
    return { data: "ok", call: networkCalls };
  };

  // Concurrent calls should share 1 network call
  const [r1, r2] = await Promise.all([
    apiCache.fetchWithCache("/users", fetcher),
    apiCache.fetchWithCache("/users", fetcher),
  ]);
  console.log("Network calls (expected 1):", networkCalls, r1, r2);
}

runTests();
