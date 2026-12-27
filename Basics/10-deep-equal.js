/**
 * Problem 10: Implement Deep Equal
 * Concepts: Objects, recursion, type checking, edge cases
 *
 * Question:
 * Implement a `deepEqual(a, b)` function that performs a deep structural equality
 * check between two values.
 *
 * Requirements:
 * 1. Primitives are compared by value (`Object.is` semantics: `NaN === NaN` is true, `+0` vs `-0` if desired).
 * 2. Arrays must have the same length and deeply equal elements at each index.
 * 3. Plain objects must have the same set of own keys and deeply equal values for each key.
 * 4. Distinguish between arrays and plain objects (e.g. `[]` is not equal to `{}`).
 * 5. (Bonus) Handle `Date`, `RegExp`, and circular references.
 *
 * Example:
 * deepEqual({ a: 1, b: [2, 3] }, { a: 1, b: [2, 3] }); // true
 */

function deepEqual(a, b) {
  // TODO: Implement your solution here
}

// -------------------- Test Cases --------------------
function runTests() {
  console.log("Primitives:", deepEqual(1, 1), deepEqual(1, "1")); // Expected: true, false
  console.log("NaN:", deepEqual(NaN, NaN)); // Expected: true
  console.log("Nested objects:", deepEqual({ a: 1, b: { c: 2 } }, { b: { c: 2 }, a: 1 })); // Expected: true
  console.log("Arrays:", deepEqual([1, [2, 3]], [1, [2, 3]]), deepEqual([1, 2], [2, 1])); // Expected: true, false
  console.log("Array vs Object:", deepEqual([], {})); // Expected: false
  console.log("Null vs Object:", deepEqual(null, {})); // Expected: false
}

runTests();
