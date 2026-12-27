/**
 * Problem 35: Implement JSON.parse() (Basic)
 * Concepts: Recursive descent parsing, tokenizing, recursion
 *
 * Question:
 * Implement `myJsonParse(str)` that parses a valid JSON string into a JavaScript
 * value without using `JSON.parse()` or `eval()`.
 *
 * Requirements:
 * 1. Support objects (`{}`), arrays (`[]`), strings (`"..."`), numbers, booleans (`true`/`false`), and `null`.
 * 2. Handle whitespace around tokens.
 * 3. Throw a `SyntaxError` on invalid JSON input.
 *
 * Example:
 * myJsonParse('{"a":1,"b":[true,null,"hi"]}'); // { a: 1, b: [true, null, "hi"] }
 */

function myJsonParse(str) {
  // TODO: Implement recursive descent parser
}

// -------------------- Test Cases --------------------
function runTests() {
  console.log(myJsonParse('{"a": 1, "b": [true, null, "hello"]}'));
  console.log(myJsonParse("[1, 2, 3]"));
  try {
    myJsonParse("{bad}");
  } catch (err) {
    console.log("SyntaxError caught:", err instanceof SyntaxError);
  }
}

runTests();
