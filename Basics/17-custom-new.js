/**
 * Problem 17: Implement Custom `new` Operator
 * Concepts: Prototypes, `Object.create`, constructor `this` binding
 *
 * Question:
 * Implement `myNew(Constructor, ...args)` that mimics JavaScript's `new` operator.
 *
 * Requirements:
 * 1. Create a new object whose prototype is `Constructor.prototype`.
 * 2. Invoke `Constructor` with `this` bound to the new object and pass `...args`.
 * 3. If `Constructor` returns an object or function, return that; otherwise return the new object.
 *
 * Example:
 * const p = myNew(Person, "Alice");
 */

function myNew(Constructor, ...args) {
  // TODO: Implement your solution here
}

// -------------------- Test Cases --------------------
function runTests() {
  function Person(name) {
    this.name = name;
  }
  Person.prototype.greet = function () {
    return `Hi, ${this.name}`;
  };

  const p = myNew(Person, "Alice");
  console.log("Instance:", p instanceof Person, p.greet()); // Expected: true "Hi, Alice"

  function CustomReturn() {
    return { custom: true };
  }
  console.log("Custom object return:", myNew(CustomReturn)); // Expected: { custom: true }
}

runTests();
