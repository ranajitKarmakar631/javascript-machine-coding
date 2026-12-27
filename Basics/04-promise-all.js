/**
 * Problem 4: Implement Promise.all()
 * Concepts: Promises, async coordination, order preservation
 *
 * Question:
 * Implement a function `promiseAll(iterable)` that behaves like `Promise.all()`.
 *
 * Requirements:
 * 1. Accepts an iterable (e.g., an Array) of promises or non-promise values.
 * 2. Returns a Promise that resolves to an array of resolved values in the SAME order
 *    as the input iterable (regardless of which promise resolves first).
 * 3. If the input iterable is empty, resolve immediately with `[]`.
 * 4. If ANY promise rejects, immediately reject with that rejection reason.
 * 5. Non-promise values in the iterable should be treated as resolved promises (`Promise.resolve(val)`).
 *
 * Example:
 * promiseAll([Promise.resolve(1), 2, Promise.resolve(3)]).then(console.log); // [1, 2, 3]
 */

function promiseAll(iterable) {
  return new Promise((resolve, reject) => {
    const items = Array.from(iterable);

    const results = [];
    let completed = 0;

    if (items.length === 0) {
      resolve([]);
      return;
    }

    items.forEach((item, index) => {
      Promise.resolve(item)
        .then((value) => {
          results[index] = value;
          completed++;

          if (completed === items.length) {
            resolve(results);
          }
        })
        .catch(reject);
    });
  });
}

// -------------------- Test Cases --------------------
async function runTests() {
  const p1 = new Promise((res) => setTimeout(() => res("first"), 100));
  const p2 = 42;
  const p3 = new Promise((res) => setTimeout(() => res("third"), 30));

  console.log("Resolved:", await promiseAll([p1, p2, p3])); // Expected: ["first", 42, "third"]
  console.log("Empty:", await promiseAll([])); // Expected: []

  try {
    await promiseAll([p1, Promise.reject("boom"), p3]);
  } catch (err) {
    console.log("Rejected:", err); // Expected: "boom"
  }
}

runTests();
