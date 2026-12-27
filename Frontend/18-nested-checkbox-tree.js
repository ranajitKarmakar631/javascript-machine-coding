/**
 * Frontend Problem 18: Nested Checkbox Tree
 * Concepts: Tree recursion, parent-child propagation, indeterminate state
 *
 * Question:
 * Build a Nested Checkbox Tree where parent and child checkboxes stay synchronized.
 *
 * Requirements:
 * 1. Checking/unchecking a parent checks/unchecks ALL its descendants.
 * 2. Checking/unchecking a child updates all its ancestors:
 *    - All children checked -> parent is checked.
 *    - No children checked -> parent is unchecked.
 *    - Some children checked -> parent is `indeterminate`.
 */

class CheckboxTreeController {
  constructor(tree) {
    this.tree = tree; // { id, label, checked: false, indeterminate: false, children: [] }
  }

  toggleNode(nodeId, checked) {
    // TODO: Update target node + descendants, then recompute ancestor states
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const tree = new CheckboxTreeController({
    id: "root",
    label: "All",
    checked: false,
    indeterminate: false,
    children: [
      { id: "c1", label: "Child 1", checked: false, indeterminate: false, children: [] },
      { id: "c2", label: "Child 2", checked: false, indeterminate: false, children: [] },
    ],
  });
  tree.toggleNode("c1", true);
  console.log("Root state:", {
    checked: tree.tree.checked,
    indeterminate: tree.tree.indeterminate,
  });
}

runTests();
