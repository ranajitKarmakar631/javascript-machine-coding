/**
 * Frontend Problem 19: Calendar Component
 * Concepts: Date math, grid generation, month navigation, date selection
 *
 * Question:
 * Build a Monthly Calendar / Date Picker component.
 *
 * Requirements:
 * 1. Render a 7-column grid (Sun–Sat) for the active month and year, including
 *    leading/trailing days from adjacent months (or blank cells).
 * 2. Navigate between previous and next months (handling Dec -> Jan year rollover).
 * 3. Highlight today's date and the currently selected date.
 * 4. Support disabling past dates or min/max date bounds.
 */

class CalendarController {
  constructor(initialDate = new Date()) {
    this.viewYear = initialDate.getFullYear();
    this.viewMonth = initialDate.getMonth(); // 0-11
    this.selectedDate = null;
  }

  prevMonth() {
    // TODO: Decrement month, handle year rollover
  }

  nextMonth() {
    // TODO: Increment month, handle year rollover
  }

  getMonthGrid() {
    // TODO: Return array of day objects/cells for the 7-column calendar grid
  }

  selectDate(date) {
    // TODO: Set selectedDate
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const cal = new CalendarController(new Date(2026, 0, 15)); // Jan 2026
  cal.prevMonth();
  console.log("Prev month (expected 2025, 11):", cal.viewYear, cal.viewMonth);
  console.log("Grid length:", cal.getMonthGrid()?.length);
}

runTests();
