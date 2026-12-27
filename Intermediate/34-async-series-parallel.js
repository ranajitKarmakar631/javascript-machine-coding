/**
 * Problem 34: Async Series & Async Parallel
 * Concepts: Async control flow, sequential vs. concurrent execution
 *
 * Question:
 * Implement two async task runners:
 * 1. `asyncSeries(tasks)`: Executes an array of async functions one after another,
 *    passing or collecting results in order.
 * 2. `asyncParallel(tasks)`: Executes all async functions concurrently and
 *    resolves with all results in order.
 *
 * Requirements:
 * 1. Both accept an array of functions `() => Promise`.
 * 2. Reject immediately if any task rejects.
 */

async function asyncSeries(tasks) {
  // TODO: Run tasks sequentially
}

async function asyncParallel(tasks) {
  // TODO: Run tasks concurrently
}

// -------------------- Test Cases --------------------
async function runTests() {
  const makeTask = (val, ms) => () =>
    new Promise((res) => setTimeout(() => res(val), ms));

  console.log("Series:", await asyncSeries([makeTask(1, 30), makeTask(2, 20)]));
  console.log("Parallel:", await asyncParallel([makeTask(1, 30), makeTask(2, 20)]));
}

runTests();
