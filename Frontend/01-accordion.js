/**
 * Frontend Problem 1: Accordion
 * Concepts: Component state, accessibility (ARIA), single vs. multi-open modes
 *
 * Question:
 * Build an Accordion component (in Vanilla JS/DOM or React) that displays
 * collapsible content panels.
 *
 * Requirements:
 * 1. Multiple sections can open/close independently by default.
 * 2. Support a `singleOpen` mode where opening one section closes all others.
 * 3. Support "Expand All" and "Collapse All" actions.
 * 4. Accessibility: proper `aria-expanded`, `aria-controls`, and keyboard support (Enter/Space).
 */

class AccordionController {
  constructor(sections = [], { singleOpen = false } = {}) {
    this.sections = sections;
    this.singleOpen = singleOpen;
    this.openIds = new Set();
  }

  toggle(id) {
    // TODO: Toggle section open/closed; respect this.singleOpen
  }

  expandAll() {
    // TODO: Expand all sections (no-op or first only if singleOpen)
  }

  collapseAll() {
    // TODO: Collapse all sections
  }

  isOpen(id) {
    return this.openIds.has(id);
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const acc = new AccordionController(
    [
      { id: "s1", title: "Section 1", content: "Content 1" },
      { id: "s2", title: "Section 2", content: "Content 2" },
    ],
    { singleOpen: true }
  );

  acc.toggle("s1");
  acc.toggle("s2");
  console.log("s1 open (should be false):", acc.isOpen("s1"));
  console.log("s2 open (should be true):", acc.isOpen("s2"));
}

runTests();
