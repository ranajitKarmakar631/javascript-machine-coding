/**
 * Frontend Problem 4: Autocomplete Search
 * Concepts: Debouncing, async race-condition handling, keyboard navigation
 *
 * Question:
 * Build an Autocomplete Search component (in Vanilla JS/DOM or React).
 *
 * Requirements:
 * 1. Debounce API calls as the user types (e.g., 300ms).
 * 2. Handle out-of-order responses (discard stale responses or use AbortController).
 * 3. Display suggestions dropdown with loading / empty states.
 * 4. Keyboard navigation: ArrowUp, ArrowDown, Enter to select, Escape to close.
 */

class AutocompleteController {
  constructor(fetchSuggestions, debounceMs = 300) {
    this.fetchSuggestions = fetchSuggestions;
    this.debounceMs = debounceMs;
    this.suggestions = [];
    this.activeIndex = -1;
    this.isOpen = false;
  }

  onInput(query) {
    // TODO: Debounce fetchSuggestions(query) and guard against stale responses
  }

  onKeyDown(key) {
    // TODO: Handle "ArrowDown", "ArrowUp", "Enter", "Escape"
  }

  selectIndex(index) {
    // TODO: Select suggestion and close dropdown
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const mockApi = async (q) => [`${q}-1`, `${q}-2`, `${q}-3`];
  const ac = new AutocompleteController(mockApi, 50);
  ac.onInput("re");
  setTimeout(() => console.log("Suggestions:", ac.suggestions), 100);
}

runTests();
