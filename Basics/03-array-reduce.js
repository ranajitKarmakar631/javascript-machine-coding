/**
 * Problem 3: Implement Array.prototype.reduce()
 * Concepts: Accumulation, callbacks, edge-case handling
 *
 * Question:
 * Implement a polyfill `Array.prototype.myReduce(callback, initialValue)` that
 * behaves like the native `Array.prototype.reduce()`.
 *
 * Requirements:
 * 1. `callback` is invoked with four arguments: `(accumulator, currentValue, currentIndex, array)`.
 * 2. If `initialValue` is provided, `accumulator` starts at `initialValue` and iteration starts at index 0.
 * 3. If `initialValue` is NOT provided, `accumulator` starts as the first defined element in the array,
 *    and iteration starts from the next index.
 * 4. Throw a `TypeError` if `callback` is not a function.
 * 5. Throw a `TypeError` if the array is empty and no `initialValue` is provided.
 * 6. Handle sparse arrays by skipping unassigned indices.
 *
 * Example:
 * [1, 2, 3, 4].myReduce((acc, curr) => acc + curr, 0); // 10
 */

Array.prototype.myReduce = function (callback, initialValue) {

  if (typeof callback != 'function') throw new TypeError("callback is not a function");

  let len = this.length;
  let accumulator = initialValue;

  for (let i = 0; i < len; i++) {
    if (Object.prototype.hasOwnProperty.call(this, i)) {
      if (accumulator === undefined) {
        accumulator = this[i]
      }
      else {
        accumulator = callback.call(this , accumulator, this[i], i, this)
      }
    }
  }
  return accumulator;
};

// -------------------- Test Cases --------------------
function runTests() {
  console.log("Sum with initialValue:", [1, 2, 3, 4].myReduce((a, b) => a + b, 0)); // Expected: 10
  console.log("Sum without initialValue:", [1, 2, 3, 4].myReduce((a, b) => a + b)); // Expected: 10
  console.log("Single element no initial:", [42].myReduce((a, b) => a + b)); // Expected: 42
  console.log(
    "Group by:",
    ["a", "b", "a"].myReduce((acc, ch) => {
      acc[ch] = (acc[ch] || 0) + 1;
      return acc;
    }, {})
  ); // Expected: { a: 2, b: 1 }

  try {
    [].myReduce((a, b) => a + b);
  } catch (err) {
    console.log("Empty array error:", err instanceof TypeError, err.message); // Expected: true
  }
}

runTests();
