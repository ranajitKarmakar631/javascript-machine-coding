/**
 * Problem 12: Implement Custom bind()
 * Concepts: `this` binding, closures, partial application, `new` operator
 *
 * Question:
 * Implement a polyfill `Function.prototype.myBind(context, ...boundArgs)` that
 * behaves like `Function.prototype.bind()`.
 *
 * Requirements:
 * 1. Throw a `TypeError` if `this` is not a function.
 * 2. Return a new function that, when called, invokes the original function with
 *    `this` set to `context` (or `globalThis` if `context` is null/undefined in non-strict mode).
 * 3. Support partial application: prepend `boundArgs` before any arguments passed
 *    at call time.
 * 4. (Bonus) Support calling the bound function with `new` (constructor call should
 *    ignore the bound `context` and use the newly created instance as `this`).
 *
 * Example:
 * const boundFn = greet.myBind(person, "Hello");
 * boundFn("!"); // "Hello, Alice!"
 */

Function.prototype.myBind = function (context, ...boundArgs) {
  // TODO: Implement your solution here
};

// -------------------- Test Cases --------------------
function runTests() {
  function introduce(greeting, punctuation) {
    return `${greeting}, I am ${this.name}${punctuation}`;
  }

  const person = { name: "Alice" };
  const boundIntro = introduce.myBind(person, "Hi");
  console.log("Bound call:", boundIntro("!")); // Expected: "Hi, I am Alice!"

  function Point(x, y) {
    this.x = x;
    this.y = y;
  }
  const BoundPoint = Point.myBind({ x: 99, y: 99 }, 10);
  const pt = new BoundPoint(20);
  console.log("With new:", pt.x, pt.y, pt instanceof Point); // Expected: 10 20 true
}

runTests();
