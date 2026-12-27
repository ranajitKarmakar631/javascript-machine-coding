/**
 * Problem 38: Trie (Prefix Tree) for Autocomplete
 * Concepts: Tree data structures, prefix matching, DFS
 *
 * Question:
 * Implement a `Trie` class with `insert(word)`, `search(word)`, `startsWith(prefix)`,
 * and `autocomplete(prefix)` methods.
 *
 * Requirements:
 * 1. `insert(word)`: Insert a word into the Trie.
 * 2. `search(word)`: Return `true` if the exact word exists.
 * 3. `startsWith(prefix)`: Return `true` if any word starts with `prefix`.
 * 4. `autocomplete(prefix)`: Return an array of all words in the Trie starting with `prefix`.
 */

class TrieNode {
  constructor() {
    this.children = new Map();
    this.isEndOfWord = false;
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  insert(word) {
    // TODO: Implement insert
  }

  search(word) {
    // TODO: Implement exact search
  }

  startsWith(prefix) {
    // TODO: Implement prefix check
  }

  autocomplete(prefix) {
    // TODO: Collect all words matching prefix
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const trie = new Trie();
  ["apple", "app", "application", "banana"].forEach((w) => trie.insert(w));
  console.log("search('app'):", trie.search("app")); // Expected: true
  console.log("autocomplete('app'):", trie.autocomplete("app")); // Expected: ["app", "apple", "application"]
}

runTests();
