/**
 * Problem 30: Implement JSON.stringify()
 * Concepts: Serialization, recursion, type handling, circular detection
 *
 * Question:
 * Implement `myStringify(value)` that converts a JavaScript value into a JSON string,
 * matching the core behavior of `JSON.stringify()`.
 *
 * Requirements:
 * 1. Handle primitives: `string` (escaped quotes), `number` (`NaN`/`Infinity` -> `"null"`),
 *    `boolean`, `null`.
 * 2. Handle arrays: `undefined`, functions, and symbols inside arrays serialize as `"null"`.
 * 3. Handle objects: skip properties whose value is `undefined`, a function, or a symbol.
 * 4. Top-level `undefined`, functions, and symbols return `undefined`.
 * 5. Handle `Date` via `.toJSON()` if present, and throw `TypeError` on circular references.
 *
 * Example:
 * myStringify({ a: 1, b: [true, "hi", undefined] }); // '{"a":1,"b":[true,"hi",null]}'
 */

function myStringify(value) {
  // TODO: Implement your solution here
}

// -------------------- Test Cases --------------------
function runTests() {
  console.log("Object:", myStringify({ a: 1, b: "hello", c: undefined, d: [1, null, true] }));
  // Expected: '{"a":1,"b":"hello","d":[1,null,true]}'

  console.log("NaN/Infinity:", myStringify([NaN, Infinity, -Infinity]));
  // Expected: '[null,null,null]'

  console.log("Top-level undefined:", myStringify(undefined)); // Expected: undefined

  const circular = {};
  circular.self = circular;
  try {
    myStringify(circular);
  } catch (err) {
    console.log("Circular error:", err instanceof TypeError); // Expected: true
  }
}

runTests();
