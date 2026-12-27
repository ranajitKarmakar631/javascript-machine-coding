/**
 * Frontend Problem 11: Image Carousel
 * Concepts: Index wrapping, timers/auto-play, keyboard navigation
 *
 * Question:
 * Build an Image Carousel / Slider component.
 *
 * Requirements:
 * 1. Next / Previous buttons with wrap-around (last -> first, first -> last).
 * 2. Pagination dots to jump directly to any slide.
 * 3. Optional auto-play with pause-on-hover and cleanup on unmount.
 * 4. Keyboard navigation (ArrowLeft / ArrowRight).
 */

class CarouselController {
  constructor(slides = [], { autoPlayMs = 0 } = {}) {
    this.slides = slides;
    this.autoPlayMs = autoPlayMs;
    this.currentIndex = 0;
  }

  next() {
    // TODO: Advance with wrap-around
  }

  prev() {
    // TODO: Go back with wrap-around
  }

  goTo(index) {
    // TODO: Jump to specific slide
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const carousel = new CarouselController(["img1.png", "img2.png", "img3.png"]);
  carousel.prev();
  console.log("Wrap to last (expected 2):", carousel.currentIndex);
  carousel.next();
  console.log("Wrap to first (expected 0):", carousel.currentIndex);
}

runTests();
