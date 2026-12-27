/**
 * Problem 6: Implement Promise.allSettled()
 * Concepts: Promise handling, aggregation of fulfilled and rejected states
 *
 * Question:
 * Implement a function `promiseAllSettled(iterable)` that behaves like `Promise.allSettled()`.
 *
 * Requirements:
 * 1. Accepts an iterable of promises or non-promise values.
 * 2. Returns a Promise that resolves after ALL input promises have settled (either fulfilled or rejected).
 * 3. Each item in the resolved array is an object:
 *    - `{ status: "fulfilled", value: <resolvedValue> }` if fulfilled
 *    - `{ status: "rejected", reason: <rejectionReason> }` if rejected
 * 4. Preserve the order of the input iterable.
 * 5. If the iterable is empty, resolve immediately with `[]`.
 *
 * Example:
 * promiseAllSettled([Promise.resolve(1), Promise.reject("err")]).then(console.log);
 * // [{ status: "fulfilled", value: 1 }, { status: "rejected", reason: "err" }]
 */

function promiseAllSettled(iterable) {
  return new Promise((resolve) => {
    let completed = 0;
    let result = [];
    let len = iterable.length;
    if (len === 0) {
      resolve(result);
      return;
    }
    for (let i = 0; i < len; i++) {
      Promise.resolve(iterable[i]).then(val => {
        result[i] = { status: "fulfilled", value: val };
        
      }, rej => {
        result[i] = { status: "rejected", reason: rej };

      }).then(() => {
        completed++;
        if (completed === len) {
          resolve(result);
        }
      })
    }
  });
}

// -------------------- Test Cases --------------------
async function runTests() {
  const p1 = Promise.resolve(10);
  const p2 = Promise.reject("failed");
  const p3 = 30;

  console.log("All settled:", await promiseAllSettled([p1, p2, p3]));
  // Expected:
  // [
  //   { status: "fulfilled", value: 10 },
  //   { status: "rejected", reason: "failed" },
  //   { status: "fulfilled", value: 30 }
  // ]

  console.log("Empty:", await promiseAllSettled([])); // Expected: []
}

runTests();
