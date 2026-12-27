/**
 * Advanced Problem 9: Build a Workflow Scheduler
 * Concepts: DAG / topological execution, async dependencies, concurrency
 *
 * Question:
 * Build a Workflow Scheduler that executes tasks respecting their dependency graph
 * (DAG) and runs independent tasks in parallel.
 *
 * Requirements:
 * 1. Each task has `{ id, deps: string[], run: async (results) => any }`.
 * 2. A task can start only after all tasks in its `deps` have completed.
 * 3. Independent tasks should execute concurrently.
 * 4. Detect cycles in dependencies and throw an error before execution.
 * 5. Return a map/object of `{ [taskId]: result }`.
 */

class WorkflowScheduler {
  constructor(tasks = []) {
    this.tasks = tasks;
  }

  async execute() {
    // TODO: Validate DAG (cycle detection), resolve dependencies, run tasks concurrently
  }
}

// -------------------- Test Cases --------------------
async function runTests() {
  const tasks = [
    { id: "A", deps: [], run: async () => 10 },
    { id: "B", deps: [], run: async () => 20 },
    { id: "C", deps: ["A", "B"], run: async (res) => res.A + res.B },
  ];

  const scheduler = new WorkflowScheduler(tasks);
  console.log("Workflow output (expected { A: 10, B: 20, C: 30 }):", await scheduler.execute());
}

runTests();
