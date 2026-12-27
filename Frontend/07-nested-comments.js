/**
 * Frontend Problem 7: Nested Comments System
 * Concepts: Tree data structures, recursion, immutable updates
 *
 * Question:
 * Build a Nested Comments System supporting arbitrary reply depth.
 *
 * Requirements:
 * 1. Render comments and nested replies recursively.
 * 2. Add a reply to any comment by `parentId`.
 * 3. Edit or delete a comment (deleting removes its subtree or marks "[deleted]").
 * 4. Collapse / expand comment threads.
 */

class CommentsTree {
  constructor(initialComments = []) {
    this.comments = initialComments; // [{ id, text, author, replies: [] }]
  }

  addReply(parentId, text, author = "Anonymous") {
    // TODO: Recursively locate parentId and append new reply
  }

  deleteComment(id) {
    // TODO: Recursively remove comment with id
  }

  editComment(id, newText) {
    // TODO: Recursively update comment text
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const tree = new CommentsTree([{ id: "1", text: "Root", author: "A", replies: [] }]);
  tree.addReply("1", "First reply", "B");
  console.log(JSON.stringify(tree.comments, null, 2));
}

runTests();
