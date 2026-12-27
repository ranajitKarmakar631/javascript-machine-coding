/**
 * Frontend Problem 14: Infinite Scroll
 * Concepts: IntersectionObserver / scroll math, pagination, loading & error states
 *
 * Question:
 * Build an Infinite Scroll list that fetches more items as the user nears the bottom.
 *
 * Requirements:
 * 1. Fetch initial page of items on mount.
 * 2. Trigger next page fetch when sentinel enters viewport (or scroll threshold reached).
 * 3. Prevent duplicate concurrent fetches while `isLoading` is true.
 * 4. Stop fetching when `hasMore` is false; handle errors with a retry option.
 */

class InfiniteScrollController {
  constructor(fetchPage) {
    this.fetchPage = fetchPage;
    this.items = [];
    this.page = 1;
    this.isLoading = false;
    this.hasMore = true;
    this.error = null;
  }

  async loadMore() {
    // TODO: Guard against isLoading / !hasMore, fetchPage(this.page), append items
  }
}

// -------------------- Test Cases --------------------
async function runTests() {
  const mockFetch = async (page) => ({
    items: [`Item ${page}-1`, `Item ${page}-2`],
    hasMore: page < 2,
  });

  const scroller = new InfiniteScrollController(mockFetch);
  await scroller.loadMore();
  await scroller.loadMore();
  console.log("Items:", scroller.items, "hasMore:", scroller.hasMore);
}

runTests();
