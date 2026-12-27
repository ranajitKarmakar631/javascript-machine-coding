/**
 * Problem 21: Flatten Nested Object
 * Concepts: Recursion, objects, dot-notation keys
 *
 * Question:
 * Implement `flattenObject(obj, prefix = "")` that converts a deeply nested
 * object (and arrays) into a single-level object with dot-separated keys.
 *
 * Requirements:
 * 1. Nested plain objects and arrays should be flattened with `"parent.child"` keys.
 * 2. Primitives and `null` should be assigned directly at their leaf key.
 * 3. Do not mutate the input object.
 *
 * Example:
 * flattenObject({ a: { b: 1, c: [2, 3] } });
 * // { "a.b": 1, "a.c.0": 2, "a.c.1": 3 }
 */

function flattenObject(obj, prefix = "") {
  // TODO: Implement your solution here
}

// -------------------- Test Cases --------------------
function runTests() {
  const input = { user: { name: "Alice", scores: [10, 20] }, active: true };
  console.log("Flattened:", flattenObject(input));
  // Expected: { "user.name": "Alice", "user.scores.0": 10, "user.scores.1": 20, active: true }
}

runTests();
