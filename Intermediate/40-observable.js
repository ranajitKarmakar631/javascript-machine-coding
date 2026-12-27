/**
 * Problem 40: Implement Mini Observable
 * Concepts: Reactive programming, Observer pattern, operators (`map`, `filter`)
 *
 * Question:
 * Implement a minimal RxJS-like `Observable` class with `subscribe` and
 * basic operators (`map`, `filter`).
 *
 * Requirements:
 * 1. `new Observable(subscriberFn)`: `subscriberFn` receives an observer `{ next, error, complete }`.
 * 2. `subscribe(observerOrNext)`: Accepts `{ next, error, complete }` or a `next` callback,
 *    and returns `{ unsubscribe() }`.
 * 3. Stop emitting values once `complete()`, `error()`, or `unsubscribe()` is called.
 * 4. Implement `map(fn)` and `filter(predicate)` methods returning a new `Observable`.
 */

class Observable {
  constructor(subscriber) {
    this._subscriber = subscriber;
  }

  subscribe(observerOrNext) {
    // TODO: Wrap observer, handle unsubscribe/complete/error guards
  }

  map(fn) {
    // TODO: Return new Observable transforming values with fn
  }

  filter(predicate) {
    // TODO: Return new Observable filtering values with predicate
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const obs = new Observable((observer) => {
    observer.next(1);
    observer.next(2);
    observer.next(3);
    observer.complete();
    observer.next(4); // Should be ignored after complete
  });

  obs
    .filter((x) => x % 2 === 1)
    .map((x) => x * 10)
    .subscribe({
      next: (v) => console.log("Value:", v), // Expected: 10, 30
      complete: () => console.log("Done!"),
    });
}

runTests();
