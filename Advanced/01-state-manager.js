/**
 * Advanced Problem 1: Build a Mini React-like State Manager
 * Concepts: State management, subscriptions, selectors, batched updates / middleware
 *
 * Question:
 * Build a lightweight store/state manager (like Redux / Zustand) with
 * `getState`, `setState` (or `dispatch`), and `subscribe`.
 *
 * Requirements:
 * 1. `createStore(initialState)` returns `{ getState, setState, subscribe }`.
 * 2. `setState(updater)` supports both partial objects and updater functions `(prev) => next`.
 * 3. `subscribe(listener, selector?)`: Notify subscribers only when state (or selected slice) changes.
 *    Return an `unsubscribe()` function.
 * 4. (Bonus) Support middleware or derived/computed values.
 */

function createStore(initialState) {
  // TODO: Implement store
}

// -------------------- Test Cases --------------------
function runTests() {
  const store = createStore({ count: 0, user: "Alice" });
  const unsub = store.subscribe((state) => console.log("State updated:", state));

  store.setState((prev) => ({ ...prev, count: prev.count + 1 }));
  unsub();
  store.setState({ count: 99 }); // Should not trigger unsubscribed listener
  console.log("Final state:", store.getState());
}

runTests();
