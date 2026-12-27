/**
 * Problem 16: Implement Promise.any()
 * Concepts: Promises, AggregateError, first-fulfilled semantics
 *
 * Question:
 * Implement a function `promiseAny(iterable)` that behaves like `Promise.any()`.
 *
 * Requirements:
 * 1. Resolves as soon as ANY promise in the iterable fulfills, with that value.
 * 2. If ALL promises reject (or the iterable is empty), reject with an `AggregateError`
 *    containing all rejection reasons in input order.
 * 3. Non-promise values should be treated as fulfilled promises.
 *
 * Example:
 * promiseAny([Promise.reject("err"), Promise.resolve(42)]).then(console.log); // 42
 */

function promiseAny(iterable) {
  // TODO: Implement your solution here
}

// -------------------- Test Cases --------------------
async function runTests() {
  console.log(
    "First fulfilled:",
    await promiseAny([Promise.reject("e1"), Promise.resolve("ok"), Promise.reject("e2")])
  ); // Expected: "ok"

  try {
    await promiseAny([Promise.reject("e1"), Promise.reject("e2")]);
  } catch (err) {
    console.log("All rejected:", err instanceof AggregateError, err.errors); // Expected: true ["e1", "e2"]
  }
}

runTests();
