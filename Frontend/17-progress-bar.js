/**
 * Frontend Problem 17: Progress Bar
 * Concepts: Clamping, smooth animation, accessibility (`role="progressbar"`)
 *
 * Question:
 * Build a configurable Progress Bar component (and optional multi-bar queue).
 *
 * Requirements:
 * 1. Accept `value` (0–100) and clamp out-of-range values safely.
 * 2. Smooth CSS transition when `value` updates.
 * 3. Display percentage label and ARIA attributes (`aria-valuenow`, `aria-valuemin`, `aria-valuemax`).
 * 4. (Bonus) Support queued/concurrent animated progress bars on button click.
 */

class ProgressBarController {
  constructor(min = 0, max = 100, initial = 0) {
    this.min = min;
    this.max = max;
    this.value = this.clamp(initial);
  }

  clamp(val) {
    // TODO: Clamp val between this.min and this.max
  }

  setValue(val) {
    // TODO: Update clamped value
  }

  getPercentage() {
    // TODO: Compute 0-100 percentage
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const pb = new ProgressBarController(0, 100, 0);
  pb.setValue(150);
  console.log("Clamped (expected 100):", pb.getPercentage());
  pb.setValue(45);
  console.log("Percentage (expected 45):", pb.getPercentage());
}

runTests();
