/**
 * Problem 31: Implement Custom Promise
 * Concepts: Promises/A+ state machine, microtasks, chaining
 *
 * Question:
 * Implement a `MyPromise` class that supports asynchronous resolution,
 * `.then(onFulfilled, onRejected)`, `.catch(onRejected)`, and `.finally(cb)`.
 *
 * Requirements:
 * 1. States: `"pending"`, `"fulfilled"`, `"rejected"` (transitions are one-way).
 * 2. `.then()` must return a new `MyPromise` to support chaining and value/promise unwrapping.
 * 3. Invoke callbacks asynchronously (e.g., via `queueMicrotask`).
 * 4. Catch synchronous errors thrown inside the executor or `.then` handlers.
 */

class MyPromise {
  constructor(executor) {
    // TODO: Initialize state, value/reason, handlers, and invoke executor
  }

  then(onFulfilled, onRejected) {
    // TODO: Return a new MyPromise and handle chaining
  }

  catch(onRejected) {
    return this.then(null, onRejected);
  }

  finally(cb) {
    // TODO: Run cb regardless of outcome and preserve value/reason
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  new MyPromise((resolve) => setTimeout(() => resolve(10), 30))
    .then((x) => x * 2)
    .then((x) => {
      console.log("Chained value (expected 20):", x);
      throw new Error("boom");
    })
    .catch((err) => console.log("Caught:", err.message));
}

runTests();
