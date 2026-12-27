/**
 * Frontend Problem 2: Shopping Cart
 * Concepts: Derived state, immutable updates, quantity & price calculation
 *
 * Question:
 * Build a Shopping Cart system (in Vanilla JS/DOM or React) for managing products.
 *
 * Requirements:
 * 1. Add products to cart (if already present, increment quantity).
 * 2. Remove products from cart.
 * 3. Increase / decrease item quantity (remove item if quantity reaches 0).
 * 4. Calculate total item count and total price accurately (avoid floating-point drift).
 */

class ShoppingCart {
  constructor() {
    this.items = new Map(); // productId -> { product, quantity }
  }

  addItem(product, qty = 1) {
    // TODO: Add or increment product quantity
  }

  removeItem(productId) {
    // TODO: Remove product from cart
  }

  updateQuantity(productId, delta) {
    // TODO: Adjust quantity by delta; remove if <= 0
  }

  getTotalPrice() {
    // TODO: Return total price rounded to 2 decimal places
  }

  getTotalItems() {
    // TODO: Return sum of quantities
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const cart = new ShoppingCart();
  cart.addItem({ id: "p1", name: "Shirt", price: 29.99 }, 2);
  cart.addItem({ id: "p2", name: "Hat", price: 15.0 }, 1);
  cart.updateQuantity("p1", -1);
  console.log("Total items (expected 2):", cart.getTotalItems());
  console.log("Total price (expected 44.99):", cart.getTotalPrice());
}

runTests();
