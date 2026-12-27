/**
 * Frontend Problem 10: Star Rating Component
 * Concepts: Hover preview state, selected state, accessibility
 *
 * Question:
 * Build a reusable Star Rating component (e.g., 1 to 5 stars).
 *
 * Requirements:
 * 1. Hovering over a star previews the rating up to that star.
 * 2. Moving the mouse away reverts to the currently selected rating.
 * 3. Clicking a star locks in the rating (optionally clicking the same star clears it).
 * 4. Keyboard accessible (Left/Right arrow keys).
 */

class StarRatingController {
  constructor(maxStars = 5, initialRating = 0) {
    this.maxStars = maxStars;
    this.rating = initialRating;
    this.hoverRating = 0;
  }

  setHover(starIndex) {
    // TODO: Set hover preview
  }

  clearHover() {
    // TODO: Reset hover preview
  }

  select(starIndex) {
    // TODO: Set rating
  }

  getDisplayRating() {
    return this.hoverRating || this.rating;
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const stars = new StarRatingController(5, 2);
  stars.setHover(4);
  console.log("Hovering 4 (expected 4):", stars.getDisplayRating());
  stars.clearHover();
  console.log("Cleared hover (expected 2):", stars.getDisplayRating());
}

runTests();
