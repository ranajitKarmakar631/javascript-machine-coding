/**
 * Problem 24: Implement Custom setInterval
 * Concepts: Timers (`setTimeout`, `clearTimeout`), closures
 *
 * Question:
 * Implement `mySetInterval(callback, delay, ...args)` and `myClearInterval(id)`
 * using only `setTimeout` and `clearTimeout`.
 *
 * Requirements:
 * 1. Repeatedly invoke `callback(...args)` every `delay` ms.
 * 2. Return a unique timer ID that can be passed to `myClearInterval(id)` to stop execution.
 * 3. Calling `myClearInterval(id)` should prevent any future scheduled invocations.
 *
 * Example:
 * const id = mySetInterval(() => console.log("tick"), 100);
 * setTimeout(() => myClearInterval(id), 350);
 */

function mySetInterval(callback, delay, ...args) {
  // TODO: Implement using setTimeout
}

function myClearInterval(id) {
  // TODO: Implement cancellation
}

// -------------------- Test Cases --------------------
function runTests() {
  let count = 0;
  const id = mySetInterval(
    (label) => {
      count++;
      console.log(label, count);
      if (count >= 3) {
        myClearInterval(id);
      }
    },
    50,
    "Tick"
  );
}

runTests();
