/**
 * Frontend Problem 12: Modal / Dialog System
 * Concepts: Portal/overlay state, focus trap, Escape & backdrop close
 *
 * Question:
 * Build an accessible Modal / Dialog system.
 *
 * Requirements:
 * 1. Open and close modal programmatically or via trigger button.
 * 2. Close on Escape key press and on backdrop click (configurable).
 * 3. Lock background page scroll while open and restore focus on close.
 * 4. Support stacked modals (LIFO: Escape closes only the topmost modal).
 */

class ModalManager {
  constructor() {
    this.stack = [];
  }

  open(modalId, options = { closeOnEscape: true, closeOnBackdrop: true }) {
    // TODO: Push modal onto stack
  }

  close(modalId) {
    // TODO: Close specific modal or top modal
  }

  handleEscape() {
    // TODO: Close topmost modal if closeOnEscape is true
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const manager = new ModalManager();
  manager.open("confirm-delete");
  manager.open("nested-info");
  manager.handleEscape();
  console.log("Remaining stack:", manager.stack.map((m) => m.id));
}

runTests();
