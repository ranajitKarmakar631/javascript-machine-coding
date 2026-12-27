/**
 * Problem 8: Implement throttle()
 * Concepts: Closures, timers / timestamps, rate limiting, `this` context
 *
 * Question:
 * Implement a `throttle(fn, limit)` function.
 *
 * Requirements:
 * 1. Ensures `fn` is called at most once every `limit` milliseconds.
 * 2. Invoke `fn` immediately on the leading call (when not currently throttled),
 *    or implement leading/trailing behavior consistently.
 * 3. Forward all arguments and preserve the `this` context when invoking `fn`.
 *
 * Example:
 * const onScroll = throttle(() => console.log("Scroll!"), 200);
 */

function throttle(fn, limit) {
  let inThrottle;
  let lastRan;
  return function (...args){
    const context = this;
    if(!inThrottle){
      fn.apply(context,args);
      lastRan = Date.now();
      inThrottle = true;
    }
    setTimeout(()=>{
      inThrottle = false;
    },limit);
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  let calls = 0;
  const throttled = throttle((label) => {
    calls++;
    console.log(`Executed (${calls}):`, label);
  }, 100);

  throttled("t=0ms");   // Should execute immediately
  throttled("t=10ms");  // Should be ignored (or scheduled for trailing)
  throttled("t=50ms");  // Should be ignored (or scheduled for trailing)

  setTimeout(() => throttled("t=150ms"), 150); // Should execute
}

runTests();
