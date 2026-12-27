/**
 * Problem 33: Implement Circuit Breaker
 * Concepts: Resilience patterns, state machine (`CLOSED` / `OPEN` / `HALF_OPEN`)
 *
 * Question:
 * Implement a `CircuitBreaker` wrapper for async functions to prevent cascading
 * failures when a downstream service is unhealthy.
 *
 * Requirements:
 * 1. Start in `"CLOSED"` state.
 * 2. If consecutive failures reach `failureThreshold`, transition to `"OPEN"` for `cooldownMs`.
 * 3. While `"OPEN"`, immediately reject calls without invoking `fn`.
 * 4. After `cooldownMs`, transition to `"HALF_OPEN"`: allow a trial call—if it succeeds,
 *    reset to `"CLOSED"`; if it fails, return to `"OPEN"`.
 */

class CircuitBreaker {
  constructor(fn, { failureThreshold = 3, cooldownMs = 1000 } = {}) {
    this.fn = fn;
    this.failureThreshold = failureThreshold;
    this.cooldownMs = cooldownMs;
    this.state = "CLOSED";
    this.failures = 0;
    this.nextAttemptTime = 0;
  }

  async exec(...args) {
    // TODO: Implement state transitions and fn invocation
  }
}

// -------------------- Test Cases --------------------
async function runTests() {
  let shouldFail = true;
  const breaker = new CircuitBreaker(
    async () => {
      if (shouldFail) throw new Error("Service down");
      return "OK";
    },
    { failureThreshold: 2, cooldownMs: 80 }
  );

  for (let i = 0; i < 3; i++) {
    try {
      await breaker.exec();
    } catch (e) {
      console.log(`Attempt ${i + 1}:`, e.message, "| state:", breaker.state);
    }
  }
}

runTests();
