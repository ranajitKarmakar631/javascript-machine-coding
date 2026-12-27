/**
 * Frontend Problem 13: Tabs Component
 * Concepts: Active state, ARIA tablist pattern, keyboard navigation
 *
 * Question:
 * Build an accessible Tabs component.
 *
 * Requirements:
 * 1. Clicking a tab activates it and shows its corresponding panel.
 * 2. Support disabled tabs (cannot be activated by click or keyboard).
 * 3. Keyboard navigation: ArrowLeft / ArrowRight (or Home / End) moves between enabled tabs.
 * 4. Proper ARIA roles: `tablist`, `tab`, `tabpanel`, `aria-selected`.
 */

class TabsController {
  constructor(tabs = []) {
    this.tabs = tabs; // [{ id, label, disabled?: boolean }]
    this.activeId = tabs.find((t) => !t.disabled)?.id ?? null;
  }

  select(id) {
    // TODO: Activate tab if not disabled
  }

  move(direction) {
    // TODO: Move +1 or -1 skipping disabled tabs
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const tabs = new TabsController([
    { id: "t1", label: "Tab 1" },
    { id: "t2", label: "Tab 2", disabled: true },
    { id: "t3", label: "Tab 3" },
  ]);
  tabs.move(1);
  console.log("Active after skipping disabled (expected t3):", tabs.activeId);
}

runTests();
