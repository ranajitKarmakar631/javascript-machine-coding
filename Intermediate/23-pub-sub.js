/**
 * Problem 23: Implement Pub/Sub
 * Concepts: Design patterns, decoupling, subscriptions
 *
 * Question:
 * Implement a `PubSub` message broker where publishers and subscribers
 * communicate via named topics without direct references to each other.
 *
 * Requirements:
 * 1. `subscribe(topic, handler)`: Register a handler for `topic` and return
 *    an `unsubscribe()` function.
 * 2. `publish(topic, data)`: Notify all active subscribers of `topic` with `data`.
 * 3. `clear(topic)`: Remove all subscribers for a topic (or all topics if omitted).
 *
 * Example:
 * const unsub = pubsub.subscribe("cart:update", (items) => console.log(items));
 * pubsub.publish("cart:update", [{ id: 1 }]);
 * unsub();
 */

class PubSub {
  constructor() {
    // TODO: Initialize topics map
  }

  subscribe(topic, handler) {
    // TODO: Register handler and return unsubscribe function
  }

  publish(topic, data) {
    // TODO: Notify all subscribers of topic
  }

  clear(topic) {
    // TODO: Clear subscribers
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const pubsub = new PubSub();
  const unsub = pubsub.subscribe("news", (msg) => console.log("Sub 1:", msg));
  pubsub.subscribe("news", (msg) => console.log("Sub 2:", msg));

  pubsub.publish("news", "Breaking!"); // Expected: Sub 1 and Sub 2 log
  unsub();
  pubsub.publish("news", "Update"); // Expected: Only Sub 2 logs
}

runTests();
