/**
 * Problem 15: Implement Curry Function
 * Concepts: Functional programming, closures, `Function.length`, recursion
 *
 * Question:
 * Implement a `curry(fn)` function that transforms a function `fn` of `N` arguments
 * into a curried version that can be called with partial arguments until all `N`
 * arguments are collected.
 *
 * Requirements:
 * 1. Support calling with one or multiple arguments at a time:
 *    `curried(1)(2)(3)`, `curried(1, 2)(3)`, `curried(1)(2, 3)`, `curried(1, 2, 3)`.
 * 2. Once collected arguments reach `fn.length`, invoke `fn` with all collected
 *    arguments and return its result.
 * 3. Preserve `this` context when invoking `fn`.
 * 4. Calling the curried function multiple times from an intermediate stage should
 *    not leak arguments across separate branches.
 *
 * Example:
 * const add = (a, b, c) => a + b + c;
 * const curriedAdd = curry(add);
 * curriedAdd(1)(2)(3); // 6
 */

function curry(fn) {
  // TODO: Implement your solution here
}

// -------------------- Test Cases --------------------
function runTests() {
  function add(a, b, c) {
    return a + b + c;
  }

  const curriedAdd = curry(add);
  console.log("1 by 1:", curriedAdd(1)(2)(3)); // Expected: 6
  console.log("2 then 1:", curriedAdd(1, 2)(3)); // Expected: 6
  console.log("1 then 2:", curriedAdd(1)(2, 3)); // Expected: 6
  console.log("All at once:", curriedAdd(1, 2, 3)); // Expected: 6

  // Branching from partial application should remain independent
  const addTen = curriedAdd(10);
  console.log("Branch A:", addTen(1)(2)); // Expected: 13
  console.log("Branch B:", addTen(5)(5)); // Expected: 20
}

runTests();
