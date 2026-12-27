/**
 * Problem 23: Implement Deep Merge
 * Concepts: Objects, recursion, immutability
 *
 * Question:
 * Implement `deepMerge(target, ...sources)` that deeply merges one or more
 * source objects into a new object without mutating the inputs.
 *
 * Requirements:
 * 1. Plain objects should be merged recursively key by key.
 * 2. Arrays and primitives from later sources overwrite earlier values.
 * 3. Do not mutate `target` or any `source` object.
 *
 * Example:
 * deepMerge({ a: { x: 1 } }, { a: { y: 2 } }); // { a: { x: 1, y: 2 } }
 */

function deepMerge(target, ...sources) {
  // TODO: Implement your solution here
}

// -------------------- Test Cases --------------------
function runTests() {
  const a = { user: { name: "Alice", prefs: { theme: "light" } }, tags: [1] };
  const b = { user: { prefs: { lang: "en" } }, tags: [2, 3] };
  console.log("Merged:", deepMerge(a, b));
  // Expected: { user: { name: "Alice", prefs: { theme: "light", lang: "en" } }, tags: [2, 3] }
}

runTests();
