/**
 * Problem 22: Implement promisify()
 * Concepts: Node-style error-first callbacks, Promises, closures
 *
 * Question:
 * Implement `promisify(fn)` (like Node's `util.promisify`) that converts a
 * callback-based function `(arg1, ..., callback)` into a Promise-returning function.
 *
 * Requirements:
 * 1. `fn` expects its last argument to be `(err, result) => void`.
 * 2. If `err` is truthy, reject the returned Promise with `err`.
 * 3. Otherwise, resolve the Promise with `result`.
 * 4. Preserve `this` context when invoked as a method.
 *
 * Example:
 * const readAsync = promisify(fs.readFile);
 */

function promisify(fn) {
  // TODO: Implement your solution here
}

// -------------------- Test Cases --------------------
function runTests() {
  function fetchUser(id, cb) {
    setTimeout(() => {
      if (id <= 0) return cb(new Error("Invalid ID"));
      cb(null, { id, name: "Alice" });
    }, 20);
  }

  const fetchUserAsync = promisify(fetchUser);
  fetchUserAsync(1).then((u) => console.log("Resolved:", u));
  fetchUserAsync(-1).catch((e) => console.log("Rejected:", e.message));
}

runTests();
