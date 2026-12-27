/**
 * Problem 17: Event Emitter
 * Concepts: Observer pattern, Map/Set, closures
 *
 * Question:
 * Implement an `EventEmitter` class supporting event subscription, emission,
 * one-time listeners, and unsubscription.
 *
 * Requirements:
 * 1. `on(event, listener)`: Register a listener for `event`. Return `this` or an unsubscribe function.
 * 2. `off(event, listener)`: Remove a specific listener for `event`.
 * 3. `once(event, listener)`: Register a listener that runs at most once, then removes itself.
 * 4. `emit(event, ...args)`: Synchronously invoke all listeners for `event` with `...args`.
 *    Return `true` if the event had listeners, `false` otherwise.
 *
 * Example:
 * const emitter = new EventEmitter();
 * emitter.on("data", (msg) => console.log(msg));
 * emitter.emit("data", "hello");
 */

class EventEmitter {
  constructor() {
    // TODO: Initialize event registry
  }

  on(event, listener) {
    // TODO: Implement on
  }

  off(event, listener) {
    // TODO: Implement off
  }

  once(event, listener) {
    // TODO: Implement once
  }

  emit(event, ...args) {
    // TODO: Implement emit
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const emitter = new EventEmitter();
  const log = (msg) => console.log("on:", msg);

  emitter.on("greet", log);
  emitter.once("greet", (msg) => console.log("once:", msg));

  emitter.emit("greet", "Hello"); // Expected: "on: Hello" and "once: Hello"
  emitter.emit("greet", "Again"); // Expected: "on: Again" only
  emitter.off("greet", log);
  console.log("Has listeners after off:", emitter.emit("greet", "Nope")); // Expected: false
}

runTests();
