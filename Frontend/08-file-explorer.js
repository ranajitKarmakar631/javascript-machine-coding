/**
 * Frontend Problem 8: File Explorer (Nested Folders)
 * Concepts: Tree traversal, recursion, folder expand/collapse, CRUD
 *
 * Question:
 * Build a VS Code-style File Explorer supporting nested folders and files.
 *
 * Requirements:
 * 1. Render folders and files with indentation based on depth.
 * 2. Expand/collapse folders on click.
 * 3. Create new files or folders inside any folder.
 * 4. Rename and delete files/folders.
 */

class FileExplorer {
  constructor(root) {
    this.root = root; // { id, name, isFolder: true, children: [] }
  }

  insertNode(parentFolderId, name, isFolder = false) {
    // TODO: Find parentFolderId and insert new node (folders sorted before files)
  }

  deleteNode(nodeId) {
    // TODO: Recursively delete nodeId
  }

  renameNode(nodeId, newName) {
    // TODO: Recursively rename nodeId
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const explorer = new FileExplorer({
    id: "root",
    name: "src",
    isFolder: true,
    children: [],
  });
  explorer.insertNode("root", "index.js", false);
  explorer.insertNode("root", "components", true);
  console.log(JSON.stringify(explorer.root, null, 2));
}

runTests();
