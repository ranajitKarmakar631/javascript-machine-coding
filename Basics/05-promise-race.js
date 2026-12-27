/**
 * Problem 5: Implement Promise.race()
 * Concepts: Async JS, Promises, first-settled semantics
 *
 * Question:
 * Implement a function `promiseRace(iterable)` that behaves like `Promise.race()`.
 *
 * Requirements:
 * 1. Accepts an iterable of promises or non-promise values.
 * 2. Returns a Promise that settles (resolves OR rejects) as soon as the first
 *    promise in the iterable settles, with that promise's value or reason.
 * 3. Non-promise values should be wrapped with `Promise.resolve()`.
 * 4. If the iterable is empty, the returned Promise remains pending forever.
 *
 * Example:
 * promiseRace([slowPromise, fastPromise]).then(console.log);
 */

function promiseRace(iterable) {
  return new Promise((resolve, reject) => {
    for (let item of iterable) {
      Promise.resolve(item).then(
        resolve,
        reject)
    }
  })
}

// -------------------- Test Cases --------------------
async function runTests() {
  const slow = new Promise((res) => setTimeout(() => res("slow"), 100));
  const fast = new Promise((res) => setTimeout(() => res("fast"), 20));
  console.log("Fastest wins:", await promiseRace([slow, fast])); // Expected: "fast"

  const fastReject = new Promise((_, rej) => setTimeout(() => rej("error first"), 10));
  try {
    await promiseRace([slow, fastReject]);
  } catch (err) {
    console.log("Fastest rejection wins:", err); // Expected: "error first"
  }

  console.log("Non-promise value:", await promiseRace([slow, "immediate"])); // Expected: "immediate"
}

runTests();
