/**
 * Problem 26: Implement pipe()
 * Concepts: Functional programming, left-to-right composition, `reduce`
 *
 * Question:
 * Implement `pipe(...fns)` that combines multiple functions into a single function
 * executed from LEFT to RIGHT.
 *
 * Requirements:
 * 1. The first function can accept any number of arguments; subsequent functions
 *    receive the return value of the previous function.
 * 2. If no functions are passed, return an identity function `(x) => x`.
 * 3. Preserve `this` context if called as a method.
 *
 * Example:
 * const fn = pipe(add1, double, square); // square(double(add1(x)))
 */

function pipe(...fns) {
  // TODO: Implement your solution here
}

// -------------------- Test Cases --------------------
function runTests() {
  const add = (a, b) => a + b;
  const double = (x) => x * 2;
  const square = (x) => x * x;

  const compute = pipe(add, double, square);
  console.log("pipe(1, 2):", compute(1, 2)); // ((1+2)*2)^2 = 36
  console.log("empty pipe:", pipe()(42)); // Expected: 42
}

runTests();
