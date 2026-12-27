/**
 * Frontend Problem 6: Data Table
 * Concepts: Sorting, pagination, filtering, derived views
 *
 * Question:
 * Build a Data Table component (in Vanilla JS/DOM or React) for tabular datasets.
 *
 * Requirements:
 * 1. Sorting: Click column header to toggle ascending / descending / none.
 * 2. Searching/Filtering: Filter rows across searchable columns.
 * 3. Pagination: Page size selector, next/prev controls, total page calculation.
 */

class DataTableController {
  constructor(rows = [], { pageSize = 5 } = {}) {
    this.rows = rows;
    this.pageSize = pageSize;
    this.currentPage = 1;
    this.searchQuery = "";
    this.sortBy = null; // { key, direction: "asc" | "desc" }
  }

  setSearch(query) {
    // TODO: Update searchQuery and reset currentPage to 1
  }

  toggleSort(key) {
    // TODO: Cycle sort direction for key
  }

  setPage(page) {
    // TODO: Clamp and set currentPage
  }

  getVisibleRows() {
    // TODO: Apply filter -> sort -> paginate and return { data, totalPages, totalRows }
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const data = [
    { id: 1, name: "Charlie", age: 30 },
    { id: 2, name: "Alice", age: 25 },
    { id: 3, name: "Bob", age: 35 },
  ];
  const table = new DataTableController(data, { pageSize: 2 });
  table.toggleSort("age");
  console.log("Visible:", table.getVisibleRows());
}

runTests();
