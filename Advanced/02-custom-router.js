/**
 * Advanced Problem 2: Build a Custom Router
 * Concepts: Routing, dynamic path params, History API / hash routing, wildcard matching
 *
 * Question:
 * Build a client-side SPA Router supporting static, dynamic (`:id`), and wildcard (`*`) routes.
 *
 * Requirements:
 * 1. `register(path, handler)`: Register a route pattern (e.g., `"/users/:id/posts/:postId"`).
 * 2. `navigate(path)`: Match `path` against registered routes, extract params,
 *    and invoke the matching handler with `{ path, params, query }`.
 * 3. Support query string parsing (e.g., `"/search?q=js&page=2"`).
 * 4. Support a fallback `"*"` (404) route when no route matches.
 */

class Router {
  constructor() {
    this.routes = [];
  }

  register(pattern, handler) {
    // TODO: Compile pattern and store route
  }

  navigate(url) {
    // TODO: Parse path + query, match route, extract params, invoke handler
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const router = new Router();
  router.register("/users/:id", ({ params, query }) =>
    console.log("User route:", params, query)
  );
  router.register("*", ({ path }) => console.log("404:", path));

  router.navigate("/users/42?tab=profile"); // Expected: { id: "42" } { tab: "profile" }
  router.navigate("/unknown"); // Expected: 404: /unknown
}

runTests();
