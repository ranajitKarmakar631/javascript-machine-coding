/**
 * Problem 9: Implement Deep Clone
 * Concepts: Recursion, reference types, circular references
 *
 * Question:
 * Implement a `deepClone(value, visited = new WeakMap())` function that creates
 * a deep copy of any JavaScript value.
 *
 * Requirements:
 * 1. Primitives (number, string, boolean, null, undefined, symbol, bigint) are returned as-is.
 * 2. Deeply clone plain objects and arrays so mutating the clone never affects the original.
 * 3. Handle special built-in objects like `Date` and `RegExp` (and optionally `Map` / `Set`).
 * 4. Handle circular references without causing a stack overflow (hint: use `WeakMap`).
 * 5. Copy own enumerable properties (and optionally symbol keys).
 *
 * Example:
 * const copy = deepClone({ a: 1, b: { c: [2, 3] } });
 */

function deepClone(value, visited = new WeakMap()) {
  // TODO: Implement your solution here
}

// -------------------- Test Cases --------------------
function runTests() {
  const original = {
    num: 1,
    nested: { arr: [1, 2, { x: 3 }] },
    date: new Date("2026-01-01"),
    regex: /abc/gi,
  };
  original.self = original; // Circular reference

  const cloned = deepClone(original);
  cloned.nested.arr[2].x = 999;

  console.log("Original x (should be 3):", original.nested.arr[2].x);
  console.log("Cloned x (should be 999):", cloned.nested.arr[2].x);
  console.log("Circular preserved:", cloned.self === cloned && cloned.self !== original);
  console.log("Date cloned:", cloned.date instanceof Date && cloned.date !== original.date);
}

runTests();
