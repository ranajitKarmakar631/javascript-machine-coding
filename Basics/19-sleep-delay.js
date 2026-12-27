/**
 * Problem 19: Implement sleep() and delay()
 * Concepts: Promises, `setTimeout`, async/await
 *
 * Question:
 * Implement `sleep(ms)` that pauses execution for `ms` milliseconds, and
 * `delay(fn, ms, ...args)` that invokes `fn(...args)` after `ms` milliseconds and
 * resolves with its return value.
 *
 * Requirements:
 * 1. `sleep(ms)` returns a Promise that resolves after `ms` ms.
 * 2. `delay(fn, ms, ...args)` returns a Promise resolving/rejecting with `fn(...args)`.
 *
 * Example:
 * await sleep(200);
 */

function sleep(ms) {
  // TODO: Implement sleep
}

function delay(fn, ms, ...args) {
  // TODO: Implement delay
}

// -------------------- Test Cases --------------------
async function runTests() {
  const start = Date.now();
  await sleep(50);
  console.log("Slept >= 45ms:", Date.now() - start >= 45);

  const res = await delay((a, b) => a + b, 30, 5, 7);
  console.log("Delayed result (expected 12):", res);
}

runTests();
