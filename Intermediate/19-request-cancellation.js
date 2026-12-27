/**
 * Problem 19: Request Cancellation
 * Concepts: AbortController, AbortSignal, Promises, timeouts
 *
 * Question:
 * Implement a `cancellableFetch(url, options = {})` or `withTimeout(promiseFn, timeoutMs)`
 * utility using `AbortController`.
 *
 * Requirements:
 * 1. Create an `AbortController` and pass its `signal` to `promiseFn(signal)`.
 * 2. Automatically abort if `timeoutMs` elapses before completion.
 * 3. Expose a `.cancel()` method (or accept an external `signal`) to allow manual cancellation.
 * 4. Clean up timers when the operation settles so no dangling timers remain.
 *
 * Example:
 * const req = createCancellableTask((signal) => mockRequest(signal), 500);
 * req.cancel();
 */

function createCancellableTask(taskFn, timeoutMs) {
  // TODO: Implement your solution here
  // Should return { promise, cancel }
}

// -------------------- Test Cases --------------------
async function runTests() {
  const mockAsyncTask = (delayMs) => (signal) =>
    new Promise((resolve, reject) => {
      if (signal.aborted) return reject(new Error("Aborted"));
      const id = setTimeout(() => resolve("Done"), delayMs);
      signal.addEventListener("abort", () => {
        clearTimeout(id);
        reject(new Error("Task aborted"));
      });
    });

  // 1. Timeout case
  try {
    const t1 = createCancellableTask(mockAsyncTask(200), 50);
    await t1.promise;
  } catch (err) {
    console.log("Timeout test:", err.message); // Expected: "Task aborted"
  }

  // 2. Manual cancel case
  const t2 = createCancellableTask(mockAsyncTask(200), 1000);
  setTimeout(() => t2.cancel(), 30);
  try {
    await t2.promise;
  } catch (err) {
    console.log("Manual cancel test:", err.message); // Expected: "Task aborted"
  }
}

runTests();
