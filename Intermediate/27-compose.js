/**
 * Problem 27: Implement compose()
 * Concepts: Functional programming, right-to-left composition, `reduceRight`
 *
 * Question:
 * Implement `compose(...fns)` that combines multiple functions into a single
 * function executed from RIGHT to LEFT.
 *
 * Requirements:
 * 1. The rightmost function can accept any number of arguments; each preceding
 *    function receives the return value of the one to its right.
 * 2. If no functions are passed, return an identity function `(x) => x`.
 * 3. Preserve `this` context if called as a method.
 *
 * Example:
 * const fn = compose(square, double, add1); // square(double(add1(x)))
 */

function compose(...fns) {
  // TODO: Implement your solution here
}

// -------------------- Test Cases --------------------
function runTests() {
  const add = (a, b) => a + b;
  const double = (x) => x * 2;
  const square = (x) => x * x;

  const compute = compose(square, double, add);
  console.log("compose(1, 2):", compute(1, 2)); // ((1+2)*2)^2 = 36
  console.log("empty compose:", compose()(42)); // Expected: 42
}

runTests();
