/**
 * Problem 16: LRU Cache
 * Concepts: Map, data structures, O(1) lookup & eviction
 *
 * Question:
 * Implement an `LRUCache` class with `get(key)` and `put(key, value)` methods
 * that operate in O(1) average time complexity.
 *
 * Requirements:
 * 1. Initialize with a positive integer `capacity`.
 * 2. `get(key)`: Return the value if `key` exists (and mark it as most recently used);
 *    otherwise return `-1`.
 * 3. `put(key, value)`: Insert or update `key`. If the cache exceeds `capacity`,
 *    evict the least recently used (LRU) key before inserting.
 *
 * Example:
 * const cache = new LRUCache(2);
 * cache.put(1, 1); cache.put(2, 2);
 * cache.get(1);    // 1
 * cache.put(3, 3); // evicts key 2
 * cache.get(2);    // -1
 */

class LRUCache {
  constructor(capacity) {
    // TODO: Initialize your data structures
  }

  get(key) {
    // TODO: Implement get
  }

  put(key, value) {
    // TODO: Implement put
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const cache = new LRUCache(2);
  cache.put(1, 10);
  cache.put(2, 20);
  console.log("get(1):", cache.get(1)); // Expected: 10
  cache.put(3, 30); // Evicts key 2
  console.log("get(2):", cache.get(2)); // Expected: -1
  cache.put(4, 40); // Evicts key 1
  console.log("get(1):", cache.get(1)); // Expected: -1
  console.log("get(3):", cache.get(3)); // Expected: 30
  console.log("get(4):", cache.get(4)); // Expected: 40
}

runTests();
