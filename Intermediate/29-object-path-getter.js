/**
 * Problem 29: Object Path Getter
 * Concepts: Recursion, string/array path parsing, safe property access
 *
 * Question:
 * Implement `get(obj, path, defaultValue)` (similar to `lodash.get`) to safely
 * read nested properties using dot/bracket notation or an array of keys.
 *
 * Requirements:
 * 1. Support string paths like `"a.b[0].c"` and array paths like `["a", "b", "0", "c"]`.
 * 2. Return `defaultValue` if the resolved value is `undefined` or if any intermediate
 *    segment is `null`/`undefined`.
 * 3. Do NOT return `defaultValue` if the resolved value is `null`, `0`, `false`, or `""`.
 *
 * Example:
 * get({ a: [{ b: 42 }] }, "a[0].b"); // 42
 * get({ a: {} }, "a.b.c", "fallback"); // "fallback"
 */

function get(obj, path, defaultValue) {
  // TODO: Implement your solution here
}

// -------------------- Test Cases --------------------
function runTests() {
  const data = { a: [{ b: { c: 0 } }], x: { y: null } };

  console.log("Nested:", get(data, "a[0].b.c")); // Expected: 0
  console.log("Array path:", get(data, ["a", "0", "b", "c"])); // Expected: 0
  console.log("Null value:", get(data, "x.y", "default")); // Expected: null
  console.log("Missing path:", get(data, "a[1].b", "default")); // Expected: "default"
}

runTests();
