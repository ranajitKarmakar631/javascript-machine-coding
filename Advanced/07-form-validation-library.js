/**
 * Advanced Problem 7: Build a Form Validation Library
 * Concepts: Validation rules, schema composition, async validators, touched/dirty state
 *
 * Question:
 * Build a declarative Form Validation Library supporting sync & async rules.
 *
 * Requirements:
 * 1. Define field rules (e.g., `required`, `minLength`, `pattern`, custom sync/async validators).
 * 2. `validateField(name, value, allValues)`: Run validators for a single field.
 * 3. `validateAll(values)`: Validate all fields and return `{ isValid, errors }`.
 * 4. Track `touched`, `dirty`, and `isSubmitting` states.
 */

class FormValidator {
  constructor(schema = {}) {
    this.schema = schema; // { fieldName: [validatorFn, ...] }
    this.errors = {};
    this.touched = new Set();
  }

  async validateField(name, value, allValues = {}) {
    // TODO: Run validators for `name` in order, stop at first error message
  }

  async validateAll(values = {}) {
    // TODO: Validate all fields in schema and return { isValid, errors }
  }
}

// -------------------- Test Cases --------------------
async function runTests() {
  const required = (msg = "Required") => (v) => (!v ? msg : null);
  const minLen = (n) => (v) => (String(v).length < n ? `Min ${n} chars` : null);

  const form = new FormValidator({
    username: [required(), minLen(3)],
    email: [required()],
  });

  console.log("Validation:", await form.validateAll({ username: "ab", email: "" }));
}

runTests();
