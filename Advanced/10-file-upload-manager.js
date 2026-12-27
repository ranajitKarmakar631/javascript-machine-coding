/**
 * Advanced Problem 10: Build a File Upload Manager
 * Concepts: Concurrency, progress tracking, pause/resume/cancel, retries
 *
 * Question:
 * Build a File Upload Manager that uploads multiple files with a concurrency limit
 * and per-file + overall progress reporting.
 *
 * Requirements:
 * 1. Queue files and upload at most `maxConcurrent` files simultaneously.
 * 2. Track per-file status (`"queued" | "uploading" | "completed" | "failed" | "cancelled"`)
 *    and progress percentage (0–100).
 * 3. Support `cancel(fileId)` and `retry(fileId)`.
 * 4. Emit progress updates to subscribers.
 */

class FileUploadManager {
  constructor(uploadFn, { maxConcurrent = 2 } = {}) {
    this.uploadFn = uploadFn; // (file, onProgress, signal) => Promise
    this.maxConcurrent = maxConcurrent;
    this.files = new Map();
    this.queue = [];
    this.activeCount = 0;
  }

  addFiles(fileList) {
    // TODO: Enqueue files and start processing
  }

  cancel(fileId) {
    // TODO: Abort in-flight upload or remove from queue
  }

  retry(fileId) {
    // TODO: Re-enqueue failed file
  }

  getOverallProgress() {
    // TODO: Compute aggregate progress across all files
  }
}

// -------------------- Test Cases --------------------
function runTests() {
  const mockUpload = (file, onProgress) =>
    new Promise((res) => {
      onProgress(50);
      setTimeout(() => {
        onProgress(100);
        res({ url: `/uploads/${file.name}` });
      }, 50);
    });

  const manager = new FileUploadManager(mockUpload, { maxConcurrent: 2 });
  manager.addFiles([
    { id: "1", name: "a.png", size: 100 },
    { id: "2", name: "b.png", size: 200 },
  ]);
  console.log("Upload manager initialized.");
}

runTests();
