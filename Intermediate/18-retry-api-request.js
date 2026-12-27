/**
 * Problem 18: Retry API Request
 * Concepts: Async/await, exponential backoff, error handling
 *
 * Question:
 * Implement a `retry(fn, retries = 3, delay = 500)` function that retries an
 * asynchronous operation upon failure.
 *
 * Requirements:
 * 1. Invoke `fn()`, which returns a Promise.
 * 2. If it resolves, return the resolved value immediately.
 * 3. If it rejects and `retries > 0`, wait `delay` ms (optionally with exponential
 *    backoff) and retry.
 * 4. If all retries are exhausted, reject with the last error.
 *
 * Example:
 * await retry(() => fetch("/api/data"), 3, 200);
 */

async function retry(fn, retries = 3, delay = 500) {
  // TODO: Implement your solution here
}

// -------------------- Test Cases --------------------
async function runTests() {
  let attempts = 0;
  const flakyApi = async () => {
    attempts++;
    if (attempts < 3) throw new Error(`Fail #${attempts}`);
    return "Success on attempt " + attempts;
  };

  console.log(await retry(flakyApi, 3, 50)); // Expected: "Success on attempt 3"

  try {
    await retry(() => Promise.reject(new Error("Always fails")), 2, 20);
  } catch (err) {
    console.log("Exhausted retries:", err.message); // Expected: "Always fails"
  }
}

runTests();
