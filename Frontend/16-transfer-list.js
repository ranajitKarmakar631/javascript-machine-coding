/**
 * Frontend Problem 16: Transfer List
 * Concepts: Dual-list state, bulk transfer, checked selection state
 *
 * Question:
 * Build a Transfer List component with two lists (Left & Right) and transfer buttons.
 *
 * Requirements:
 * 1. Check/uncheck items in either list.
 * 2. Move checked items Left -> Right or Right -> Left.
 * 3. Move ALL items Left -> Right (`>>`) or Right -> Left (`<<`).
 * 4. Disable transfer buttons when no eligible items are available to move.
 */

class TransferListController {
  constructor(leftItems = [], rightItems = []) {
    this.left = [...leftItems];
    this.right = [...rightItems];
    this.checked = new Set();
  }

  toggleCheck(item) {
    // TODO: Toggle item in checked Set
  }

  moveCheckedRight() {
    // TODO: Move checked items from left to right and uncheck them
  }

  moveCheckedLeft() {
    // TODO: Move checked items from right to left and uncheck them
  }

  moveAllRight() {
    // TODO: Move all items from left to right
  }

  moveAllLeft() {
    // TODO: Move all items from right to left
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const tl = new TransferListController(["HTML", "CSS", "JS"], ["React"]);
  tl.toggleCheck("JS");
  tl.moveCheckedRight();
  console.log("Left:", tl.left, "Right:", tl.right);
}

runTests();
