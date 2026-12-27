/**
 * Advanced Problem 5: Build a Notification System
 * Concepts: Queue, events, auto-dismiss timers, max-visible limit
 *
 * Question:
 * Build a Toast / Notification System that manages queued and active notifications.
 *
 * Requirements:
 * 1. `notify({ message, type, duration })`: Add a notification with a unique ID.
 * 2. Enforce a `maxVisible` limit (extra notifications wait in a queue until a slot opens).
 * 3. Auto-dismiss notifications after `duration` ms (unless `duration === 0` for persistent).
 * 4. `dismiss(id)` manually removes a notification and promotes the next queued item.
 * 5. `subscribe(listener)` notifies UI subscribers whenever the active list changes.
 */

class NotificationManager {
  constructor({ maxVisible = 3, defaultDuration = 3000 } = {}) {
    this.maxVisible = maxVisible;
    this.defaultDuration = defaultDuration;
    this.active = [];
    this.queue = [];
    this.listeners = new Set();
  }

  notify(options) {
    // TODO: Create notification, show or queue, schedule auto-dismiss
  }

  dismiss(id) {
    // TODO: Remove from active, clear timer, promote next from queue
  }

  subscribe(listener) {
    // TODO: Register listener and return unsubscribe
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const nm = new NotificationManager({ maxVisible: 2, defaultDuration: 100 });
  nm.subscribe((list) => console.log("Active:", list.map((n) => n.message)));

  nm.notify({ message: "First" });
  nm.notify({ message: "Second" });
  nm.notify({ message: "Third (queued)" });
}

runTests();
