/**
 * Problem 28: Group Array of Objects
 * Concepts: Map, reduce, data transformation
 *
 * Question:
 * Implement `groupBy(array, keyOrFn)` (similar to `Object.groupBy`) that groups
 * an array of objects by a property name or a selector function.
 *
 * Requirements:
 * 1. If `keyOrFn` is a string, group items by `item[keyOrFn]`.
 * 2. If `keyOrFn` is a function, group items by `keyOrFn(item, index)`.
 * 3. Return a plain object (or `Map` if specified) mapping each group key to an array of items.
 * 4. Do not mutate the input array.
 *
 * Example:
 * groupBy([{ role: "dev" }, { role: "pm" }, { role: "dev" }], "role");
 * // { dev: [{ role: "dev" }, { role: "dev" }], pm: [{ role: "pm" }] }
 */

function groupBy(array, keyOrFn) {
  // TODO: Implement your solution here
}

// -------------------- Test Cases --------------------
function runTests() {
  const users = [
    { name: "Alice", dept: "Eng", age: 28 },
    { name: "Bob", dept: "Design", age: 32 },
    { name: "Charlie", dept: "Eng", age: 24 },
  ];

  console.log("By property:", groupBy(users, "dept"));
  console.log(
    "By function:",
    groupBy(users, (u) => (u.age >= 30 ? "30+" : "<30"))
  );
}

runTests();
