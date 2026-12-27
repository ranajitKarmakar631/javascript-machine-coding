/**
 * Problem 20: Concurrent Promise Execution
 * Concepts: Promise management, concurrency pool, order preservation
 *
 * Question:
 * Implement `promisePool(tasks, concurrency)` where `tasks` is an array of
 * functions returning Promises, and at most `concurrency` tasks run simultaneously.
 *
 * Requirements:
 * 1. Execute at most `concurrency` tasks at any given time.
 * 2. As soon as one task finishes, start the next queued task.
 * 3. Return a Promise that resolves to an array of results in the SAME order as `tasks`.
 * 4. If any task rejects, reject the pool Promise (or collect errors if configured).
 *
 * Example:
 * await promisePool([() => fetchA(), () => fetchB(), () => fetchC()], 2);
 */

async function promisePool(tasks, concurrency = 2) {
  // TODO: Implement your solution here
}

// -------------------- Test Cases --------------------
async function runTests() {
  let active = 0;
  let maxActive = 0;

  const makeTask = (id, ms) => () =>
    new Promise((res) => {
      active++;
      maxActive = Math.max(maxActive, active);
      setTimeout(() => {
        active--;
        res(`Task ${id}`);
      }, ms);
    });

  const results = await promisePool(
    [makeTask(1, 80), makeTask(2, 40), makeTask(3, 60), makeTask(4, 20)],
    2
  );

  console.log("Results:", results); // Expected: ["Task 1", "Task 2", "Task 3", "Task 4"]
  console.log("Max concurrent:", maxActive); // Expected: 2
}

runTests();
