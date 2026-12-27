/**
 * Problem 39: Dependency Resolver (Topological Sort)
 * Concepts: Directed Acyclic Graph (DAG), Kahn's algorithm / DFS, cycle detection
 *
 * Question:
 * Implement `resolveDependencies(graph)` that determines a valid execution/install
 * order given a map of `{ node: [dependencies] }`.
 *
 * Requirements:
 * 1. Every dependency of a node must appear BEFORE the node itself in the output array.
 * 2. Throw an `Error` if a circular dependency (cycle) is detected.
 *
 * Example:
 * resolveDependencies({ app: ["db", "auth"], auth: ["db"], db: [] });
 * // ["db", "auth", "app"]
 */

function resolveDependencies(graph) {
  // TODO: Implement topological sort with cycle detection
}

// -------------------- Test Cases --------------------
function runTests() {
  const graph = {
    app: ["db", "auth"],
    auth: ["db"],
    db: [],
  };
  console.log("Order:", resolveDependencies(graph)); // Expected: ["db", "auth", "app"]

  try {
    resolveDependencies({ a: ["b"], b: ["a"] });
  } catch (err) {
    console.log("Cycle detected:", err.message);
  }
}

runTests();
