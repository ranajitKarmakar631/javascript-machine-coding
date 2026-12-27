/**
 * Problem 13: Implement call() and apply()
 * Concepts: Function methods, `this` binding, `Symbol` property keys
 *
 * Question:
 * Implement polyfills `Function.prototype.myCall(context, ...args)` and
 * `Function.prototype.myApply(context, argsArray)` without using native `.call`
 * or `.apply`.
 *
 * Requirements:
 * 1. Throw a `TypeError` if `this` is not a function.
 * 2. If `context` is `null` or `undefined`, default to `globalThis`.
 * 3. If `context` is a primitive (e.g., number, string), box it with `Object(context)`.
 * 4. Temporarily attach the function to `context` using a unique `Symbol` key so
 *    existing properties are never overwritten, invoke it, and clean up the key.
 * 5. For `myApply`, handle omitted/null/undefined `argsArray` as `[]`, and throw a
 *    `TypeError` if `argsArray` is provided but not array-like/iterable as expected.
 *
 * Example:
 * sum.myCall({ offset: 10 }, 1, 2);    // 13
 * sum.myApply({ offset: 10 }, [1, 2]); // 13
 */

Function.prototype.myCall = function (context, ...args) {
  // TODO: Implement your solution here
};

Function.prototype.myApply = function (context, argsArray) {
  // TODO: Implement your solution here
};

// -------------------- Test Cases --------------------
function runTests() {
  function sum(a, b) {
    return (this.offset || 0) + a + b;
  }

  console.log("myCall:", sum.myCall({ offset: 10 }, 2, 3)); // Expected: 15
  console.log("myApply:", sum.myApply({ offset: 10 }, [2, 3])); // Expected: 15
  console.log("myCall null context:", sum.myCall(null, 4, 5)); // Expected: 9
  console.log("myApply no args:", (() => "ok").myApply({})); // Expected: "ok"
}

runTests();
