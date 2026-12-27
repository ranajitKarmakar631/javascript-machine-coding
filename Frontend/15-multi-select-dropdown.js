/**
 * Frontend Problem 15: Multi-select Dropdown
 * Concepts: Set/array selection, search filtering, chips/tags UI
 *
 * Question:
 * Build a Multi-select Dropdown with search and removable selected tags.
 *
 * Requirements:
 * 1. Toggle options on/off; display selected items as removable chips/tags.
 * 2. Filter dropdown options by search input.
 * 3. "Select All" / "Clear All" actions.
 * 4. Close dropdown on outside click or Escape key.
 */

class MultiSelectController {
  constructor(options = []) {
    this.options = options; // [{ value, label }]
    this.selected = new Set();
    this.query = "";
    this.isOpen = false;
  }

  toggleOption(value) {
    // TODO: Add/remove value in selected Set
  }

  selectAll() {
    // TODO: Select all currently filtered options
  }

  clearAll() {
    // TODO: Clear all selections
  }

  getFilteredOptions() {
    // TODO: Filter options by this.query
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const ms = new MultiSelectController([
    { value: "js", label: "JavaScript" },
    { value: "ts", label: "TypeScript" },
  ]);
  ms.toggleOption("js");
  console.log("Selected:", [...ms.selected]);
}

runTests();
