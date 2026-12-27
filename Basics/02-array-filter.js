/**
 * Problem 2: Implement Array.prototype.filter()
 * Concepts: Callbacks, higher-order functions, `this` binding, sparse arrays
 *
 * Question:
 * Implement a polyfill `Array.prototype.myFilter(callback, thisArg)` that behaves
 * like the native `Array.prototype.filter()`.
 *
 * Requirements:
 * 1. `callback` is invoked with three arguments: `(element, index, array)`.
 * 2. Support optional `thisArg` as the `this` value when executing `callback`.
 * 3. Throw a `TypeError` if `callback` is not a function.
 * 4. Return a new array containing only elements for which `callback` returns a truthy value.
 * 5. Handle sparse arrays: skip unassigned indices.
 *
 * Example:
 * [1, 2, 3, 4].myFilter((num) => num % 2 === 0); // [2, 4]
 */

Array.prototype.myFilter = function (callback, thisArg) {
  if (typeof callback != 'function') throw new TypeError("callback is not a function");

  let result = [];
  let len = this.length;

  for (let i = 0; i < len; i++) {
    if (Object.prototype.hasOwnProperty.call(this, i)) {
      let value = this[i];
      if (callback.call(thisArg, value, i, this))
        result.push(value);
    }
  }
  return result;
}

// -------------------- Test Cases --------------------
function runTests() {
  const nums = [1, 2, 3, 4, 5, 6];
  console.log("Evens:", nums.myFilter((x) => x % 2 === 0)); // Expected: [2, 4, 6]

  const threshold = { min: 3 };
  console.log(
    "With thisArg:",
    nums.myFilter(function (x) {
      return x >= this.min;
    }, threshold)
  ); // Expected: [3, 4, 5, 6]

  const sparse = [1, , 3, undefined, 5];
  console.log("Sparse array:", sparse.myFilter(() => true)); // Expected: [1, 3, undefined, 5]
}

runTests();
