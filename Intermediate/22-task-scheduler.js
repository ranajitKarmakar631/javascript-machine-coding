/**
 * Problem 22: Task Scheduler
 * Concepts: Queue, concurrency, async execution
 *
 * Question:
 * Implement a `TaskScheduler` class that limits the number of concurrently
 * running async tasks.
 *
 * Requirements:
 * 1. `constructor(concurrency)`: Maximum number of tasks running at once.
 * 2. `add(taskFn)`: Accepts an async/Promise-returning function, queues it,
 *    and returns a Promise that resolves/rejects with `taskFn`'s result.
 * 3. When a running task settles, immediately dequeue and start the next task.
 *
 * Example:
 * const scheduler = new TaskScheduler(2);
 * scheduler.add(() => fetchUser(1));
 */

class TaskScheduler {
  constructor(concurrency = 1) {
    // TODO: Initialize queue and active count
  }

  add(taskFn) {
    // TODO: Queue task and return a Promise
  }
}

// -------------------- Test Cases --------------------
async function runTests() {
  const scheduler = new TaskScheduler(2);
  const delay = (ms, val) => () =>
    new Promise((res) => setTimeout(() => res(val), ms));

  const results = await Promise.all([
    scheduler.add(delay(60, "A")),
    scheduler.add(delay(30, "B")),
    scheduler.add(delay(20, "C")),
  ]);

  console.log("Scheduled results:", results); // Expected: ["A", "B", "C"]
}

runTests();
