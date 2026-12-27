/**
 * Problem 18: Implement Custom `instanceof`
 * Concepts: Prototype chain, `Object.getPrototypeOf`
 *
 * Question:
 * Implement `myInstanceOf(obj, Constructor)` that behaves like `obj instanceof Constructor`.
 *
 * Requirements:
 * 1. Return `false` if `obj` is `null`, `undefined`, or a primitive value.
 * 2. Throw a `TypeError` if `Constructor` is not a function or has no `.prototype`.
 * 3. Walk up `obj`'s prototype chain using `Object.getPrototypeOf` until you
 *    find `Constructor.prototype` or reach `null`.
 *
 * Example:
 * myInstanceOf([], Array); // true
 */

function myInstanceOf(obj, Constructor) {
  // TODO: Implement your solution here
}

// -------------------- Test Cases --------------------
function runTests() {
  console.log("Array:", myInstanceOf([], Array)); // Expected: true
  console.log("Object:", myInstanceOf([], Object)); // Expected: true
  console.log("Primitive:", myInstanceOf(42, Number)); // Expected: false
  console.log("Null:", myInstanceOf(null, Object)); // Expected: false
}

runTests();
