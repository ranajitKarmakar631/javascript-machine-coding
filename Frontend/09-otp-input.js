/**
 * Frontend Problem 9: OTP Input Component
 * Concepts: Controlled inputs, focus management, clipboard paste handling
 *
 * Question:
 * Build an N-digit OTP Input component (e.g., 6 boxes).
 *
 * Requirements:
 * 1. Accept only numeric digits (0-9).
 * 2. Auto-focus the next input box when a digit is entered.
 * 3. Pressing Backspace on an empty box moves focus to the previous box and clears it.
 * 4. Support pasting a full OTP string (e.g. "123456") to fill all boxes at once.
 * 5. Invoke `onComplete(otpString)` once all boxes are filled.
 */

class OTPController {
  constructor(length = 6, onComplete = () => {}) {
    this.length = length;
    this.values = Array(length).fill("");
    this.activeIndex = 0;
    this.onComplete = onComplete;
  }

  handleInput(index, char) {
    // TODO: Validate digit, set value, advance activeIndex, trigger onComplete if full
  }

  handleBackspace(index) {
    // TODO: Clear current or move back and clear previous
  }

  handlePaste(pastedText) {
    // TODO: Extract digits up to this.length, fill values, update activeIndex
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const otp = new OTPController(4, (code) => console.log("Completed OTP:", code));
  otp.handlePaste("4829");
  console.log("Values:", otp.values);
}

runTests();
