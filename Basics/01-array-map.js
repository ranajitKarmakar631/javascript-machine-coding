/**
 * Problem 1: Implement Array.prototype.map()
 * Concepts: Higher-order functions, callbacks, `this` binding, sparse arrays
 *
 * Question:
 * Implement a polyfill `Array.prototype.myMap(callback, thisArg)` that behaves
 * like the native `Array.prototype.map()`.
 *
 * Requirements:
 * 1. `callback` is invoked with three arguments: `(element, index, array)`.
 * 2. Support optional `thisArg` as the `this` value when executing `callback`.
 * 3. Throw a `TypeError` if `callback` is not a function.
 * 4. Do not mutate the original array.
 * 5. Handle sparse arrays: skip unassigned indices while preserving the result length.
 *
 * Example:
 * [1, 2, 3].myMap((num, idx) => num * 2 + idx); // [2, 5, 8]
 */

Array.prototype.myMap = function (callback, thisArg) {
  if (typeof callback != "function") throw new TypeError("callback is not a function");

  // if(thisArg == null || thisArg == undefined )
  //   throw new TypeError("thisArg is invalid");

  console.log("______________________")
  let result = [];
  let len = this.length;
  console.log("this : ", this)

  for (let i = 0; i < len; i++) {
    console.log("hasOwn property :", this.hasOwnProperty(i))
    if (this.hasOwnProperty(i)) {

      let value = this[i];
      let a = callback.call(thisArg, value, i, this)
      console.log("valeu eof a ", a)
      result.push(a);
    }
  }
  console.log("______________________")

  return result;
};

// -------------------- Test Cases --------------------
function runTests() {
  const nums = [1, 2, 3, 4];
  console.log("Basic:", nums.myMap((x) => x * 2)); // Expected: [2, 4, 6, 8]

  const multiplier = { factor: 10 };
  console.log(
    "With thisArg:",
    nums.myMap(function (x) {
      return x * this.factor;
    }, multiplier)
  ); // Expected: [10, 20, 30, 40]

  // Sparse array: index 1 is empty
  const sparse = [1, , 3];
  console.log("Sparse array:", sparse.myMap((x) => x * 2)); // Expected: [2, <1 empty item>, 6]
}

runTests();
