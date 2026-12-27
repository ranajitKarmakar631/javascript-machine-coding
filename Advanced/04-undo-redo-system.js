/**
 * Advanced Problem 4: Build an Undo/Redo System
 * Concepts: State history, command/memento pattern, bounded stacks
 *
 * Question:
 * Build an Undo/Redo history manager (using snapshots or the Command pattern).
 *
 * Requirements:
 * 1. `execute(newState)` (or `push(state)`): Record a new state and clear the redo stack.
 * 2. `undo()`: Revert to the previous state if available.
 * 3. `redo()`: Re-apply the most recently undone state if available.
 * 4. `canUndo()` and `canRedo()` helpers, plus an optional `maxHistory` limit.
 */

class UndoRedoManager {
  constructor(initialState, maxHistory = 50) {
    this.past = [];
    this.present = initialState;
    this.future = [];
    this.maxHistory = maxHistory;
  }

  setState(newState) {
    // TODO: Push present to past, set present = newState, clear future
  }

  undo() {
    // TODO: Move present to future, pop from past
  }

  redo() {
    // TODO: Move present to past, pop from future
  }

  canUndo() {
    return this.past.length > 0;
  }

  canRedo() {
    return this.future.length > 0;
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const history = new UndoRedoManager("v1");
  history.setState("v2");
  history.setState("v3");
  history.undo();
  console.log("After undo (expected v2):", history.present);
  history.redo();
  console.log("After redo (expected v3):", history.present);
}

runTests();
