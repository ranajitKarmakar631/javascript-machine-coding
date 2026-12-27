/**
 * Problem 25: Implement once()
 * Concepts: Closures, higher-order functions, `this` binding
 *
 * Question:
 * Implement a `once(fn)` function that restricts `fn` to be invoked at most once.
 *
 * Requirements:
 * 1. The first call invokes `fn` with the provided `this` context and arguments,
 *    and caches its return value.
 * 2. Subsequent calls return the cached result from the first call without
 *    re-executing `fn`.
 *
 * Example:
 * const init = once(() => { console.log("Init!"); return 42; });
 * init(); // logs "Init!", returns 42
 * init(); // does not log, returns 42
 */

function once(fn) {
  // TODO: Implement your solution here
}

// -------------------- Test Cases --------------------
function runTests() {
  let calls = 0;
  const initialize = once(function (val) {
    calls++;
    return `${this.prefix}:${val}`;
  });

  const obj = { prefix: "OK", initialize };
  console.log("1st:", obj.initialize(10)); // Expected: "OK:10"
  console.log("2nd:", obj.initialize(99)); // Expected: "OK:10"
  console.log("Total calls:", calls); // Expected: 1
}

runTests();
