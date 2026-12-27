/**
 * Frontend Problem 5: Kanban Board
 * Concepts: Drag and drop, nested state updates, column & task CRUD
 *
 * Question:
 * Build a Kanban Board (in Vanilla JS/DOM or React) with columns and draggable tasks.
 *
 * Requirements:
 * 1. Create and delete columns (e.g., Todo, In Progress, Done).
 * 2. Add, edit, and delete tasks within a column.
 * 3. Move tasks between columns (and reorder within the same column) via Drag & Drop.
 */

class KanbanBoard {
  constructor() {
    this.columns = []; // [{ id, title, tasks: [{ id, title }] }]
  }

  addColumn(title) {
    // TODO: Create a new column
  }

  deleteColumn(columnId) {
    // TODO: Remove a column
  }

  addTask(columnId, title) {
    // TODO: Add task to column
  }

  moveTask(taskId, fromColumnId, toColumnId, targetIndex) {
    // TODO: Move task between columns or reorder within same column
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const board = new KanbanBoard();
  const col1 = board.addColumn("Todo");
  const col2 = board.addColumn("Done");
  if (col1 && col2) {
    const task = board.addTask(col1.id, "Write tests");
    if (task) board.moveTask(task.id, col1.id, col2.id, 0);
  }
  console.log("Board columns:", JSON.stringify(board.columns, null, 2));
}

runTests();
