/**
 * Problem 36: Object Path Setter
 * Concepts: Path parsing, dynamic object/array creation, mutation
 *
 * Question:
 * Implement `set(obj, path, value)` (similar to `lodash.set`) that sets a
 * value at a nested path, creating intermediate objects or arrays if missing.
 *
 * Requirements:
 * 1. Support string paths (`"a.b[0].c"`) and array paths (`["a", "b", "0", "c"]`).
 * 2. If a missing segment is followed by a numeric index (e.g., `"0"`), create an Array;
 *    otherwise create a plain Object.
 * 3. Return `obj`.
 *
 * Example:
 * const obj = {};
 * set(obj, "a[0].b", 42); // { a: [{ b: 42 }] }
 */

function set(obj, path, value) {
  // TODO: Implement your solution here
}

// -------------------- Test Cases --------------------
function runTests() {
  const obj = {};
  set(obj, "user.profile.name", "Alice");
  set(obj, "user.scores[0]", 95);
  console.log("Result:", JSON.stringify(obj));
  // Expected: {"user":{"profile":{"name":"Alice"},"scores":[95]}}
}

runTests();
