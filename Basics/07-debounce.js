/**
 * Problem 7: Implement debounce()
 * Concepts: Closures, timers (`setTimeout`, `clearTimeout`), `this` context
 *
 * Question:
 * Implement a `debounce(fn, delay)` function.
 *
 * Requirements:
 * 1. Delays invoking `fn` until after `delay` milliseconds have elapsed since
 *    the last time the debounced function was invoked.
 * 2. Forward all arguments passed to the debounced function to `fn`.
 * 3. Preserve the `this` context of the caller when invoking `fn`.
 * 4. (Bonus) Add a `.cancel()` method on the debounced function to cancel any pending execution.
 *
 * Example:
 * const debouncedSearch = debounce((q) => console.log("Searching:", q), 300);
 * debouncedSearch("a");
 * debouncedSearch("ab"); // Only "ab" logs after 300ms
 */

function debounce(fn, delay) {
  let timerId;
  return function(...args)
  {
    const context = this;
    clearTimeout(timerId);
    timerId = setTimeout(()=>{
      fn.apply(context, args)
    }, delay)
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  let count = 0;
  const log = debounce(function (msg) {
    count++;
    console.log(`Call #${count}:`, msg, "| this.id:", this?.id);
  }, 100);

  const ctx = { id: "input-box", log };
  ctx.log("h");
  ctx.log("he");
  ctx.log("hello"); // Only this should run after ~100ms with this.id === "input-box"
}

runTests();
