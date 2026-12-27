/**
 * Frontend Problem 3: Todo Application
 * Concepts: CRUD operations, search & filtering, localStorage persistence
 *
 * Question:
 * Build a Todo Application (in Vanilla JS/DOM or React) with persistence.
 *
 * Requirements:
 * 1. CRUD: Create, read, toggle complete, edit title, and delete todos.
 * 2. Search by text and filter by status (`"all" | "active" | "completed"`).
 * 3. Persist todos to `localStorage` (with a fallback in-memory store for Node).
 */

class TodoStore {
  constructor(storageKey = "todos_app") {
    this.storageKey = storageKey;
    this.todos = [];
  }

  add(title) {
    // TODO: Add new todo { id, title, completed: false, createdAt }
  }

  toggle(id) {
    // TODO: Toggle completed state
  }

  update(id, newTitle) {
    // TODO: Update todo title
  }

  remove(id) {
    // TODO: Delete todo by id
  }

  filter({ status = "all", query = "" } = {}) {
    // TODO: Return filtered todos matching status and search query
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const store = new TodoStore();
  const t1 = store.add("Learn JS");
  store.add("Build Projects");
  if (t1) store.toggle(t1.id);
  console.log("Active:", store.filter({ status: "active" }));
  console.log("Search 'Learn':", store.filter({ query: "learn" }));
}

runTests();
