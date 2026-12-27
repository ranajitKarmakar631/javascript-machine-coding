/**
 * Advanced Problem 6: Build a Chat Application
 * Concepts: WebSockets, reconnection backoff, message ordering, offline queue
 *
 * Question:
 * Build a resilient Chat Client controller over a WebSocket-like transport.
 *
 * Requirements:
 * 1. Connect to a WebSocket endpoint and handle `open`, `message`, `close`, and `error`.
 * 2. Automatically reconnect on unexpected disconnect using exponential backoff.
 * 3. Queue outgoing messages while disconnected and flush them once reconnected.
 * 4. Support optimistic message status (`"sending" | "sent" | "failed"`) and room/channel subscriptions.
 */


class ChatClient {
  constructor(createSocket, options = {}) {
    this.createSocket = createSocket;

    this.socket = null;
    this.isConnected = false;
    this.shouldReconnect = true;

    // Message management
    this.messages = [];
    this.outboxQueue = [];
    this.inFlight = new Map();

    // Room management
    this.rooms = new Set();

    // Reconnection configuration
    this.baseDelay = options.baseDelay ?? 1000;
    this.maxDelay = options.maxDelay ?? 30000;
    this.reconnectAttempts = 0;
    this.reconnectTimer = null;

    // Message retry configuration
    this.ackTimeout = options.ackTimeout ?? 10000;
    this.maxMessageAttempts = options.maxMessageAttempts ?? 3;

    this.messageCounter = 0;
  }

  // Generate unique message IDs
  generateId() {
    return globalThis.crypto?.randomUUID?.() ??
      `${Date.now()}-${++this.messageCounter}`;
  }

  // ---------------- CONNECTION ----------------

  connect() {
    this.shouldReconnect = true;

    // Prevent duplicate connections
    if (this.socket || this.isConnected) return;

    clearTimeout(this.reconnectTimer);
    this.reconnectTimer = null;

    let socket;

    try {
      socket = this.createSocket();
    } catch (error) {
      this.scheduleReconnect();
      return;
    }

    this.socket = socket;

    socket.addEventListener("open", () => {
      if (this.socket !== socket) return;

      this.isConnected = true;
      this.reconnectAttempts = 0;

      console.log("Connected!");

      // Restore room subscriptions
      for (const roomId of this.rooms) {
        this.sendControl("SUBSCRIBE", { roomId });
      }

      // Send pending messages
      this.flushQueue();
    });

    socket.addEventListener("message", (event) => {
      if (this.socket !== socket) return;

      this.handleMessage(event.data);
    });

    socket.addEventListener("close", () => {
      this.handleDisconnect(socket);
    });

    socket.addEventListener("error", () => {
      if (this.socket !== socket) return;

      this.handleDisconnect(socket);

      try {
        socket.close();
      } catch {}
    });
  }

  // ---------------- RECONNECTION ----------------

  scheduleReconnect() {
    if (!this.shouldReconnect || this.reconnectTimer) return;

    const delay = Math.min(
      this.baseDelay * Math.pow(2, this.reconnectAttempts),
      this.maxDelay
    );

    this.reconnectAttempts++;

    console.log(`Reconnecting in ${delay}ms`);

    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      this.connect();
    }, delay);
  }

  handleDisconnect(socket) {
    // Ignore events from old connections
    if (this.socket !== socket) return;

    console.log("Disconnected!");

    this.socket = null;
    this.isConnected = false;

    // Preserve unacknowledged messages
    const pending = [];

    for (const [id, entry] of this.inFlight) {
      clearTimeout(entry.timer);

      if (entry.message.attempts >= this.maxMessageAttempts) {
        entry.message.status = "failed";
      } else {
        entry.message.status = "sending";
        pending.push(entry.message);
      }
    }

    this.inFlight.clear();

    // Restore original sending order
    this.outboxQueue = [
      ...pending,
      ...this.outboxQueue
    ];

    this.scheduleReconnect();
  }

  // ---------------- SEND MESSAGE ----------------

  sendMessage(roomId, text) {
    const message = {
      id: this.generateId(),
      roomId,
      text,
      status: "sending",
      attempts: 0,
      createdAt: Date.now()
    };

    // Optimistic UI update
    this.messages.push(message);

    // Queue first, then flush if connected
    this.outboxQueue.push(message);

    this.flushQueue();

    return message;
  }

  flushQueue() {
    if (!this.isConnected || !this.socket) return;

    while (this.outboxQueue.length > 0) {
      const message = this.outboxQueue.shift();

      if (!this.sendQueuedMessage(message)) {
        // Preserve the message if sending fails
        this.outboxQueue.unshift(message);

        this.handleDisconnect(this.socket);
        return;
      }
    }
  }

  sendQueuedMessage(message) {
    if (!this.socket || !this.isConnected) return false;

    message.attempts++;

    const success = this.sendPacket({
      type: "SEND_MESSAGE",
      payload: {
        id: message.id,
        roomId: message.roomId,
        text: message.text
      }
    });

    if (!success) return false;

    // Wait for server acknowledgement
    const timer = setTimeout(() => {
      this.handleAckTimeout(message.id);
    }, this.ackTimeout);

    this.inFlight.set(message.id, {
      message,
      timer
    });

    return true;
  }

  // ---------------- ACKNOWLEDGEMENT ----------------

  handleAckTimeout(messageId) {
    const entry = this.inFlight.get(messageId);

    if (!entry) return;

    clearTimeout(entry.timer);
    this.inFlight.delete(messageId);

    const message = entry.message;

    if (message.attempts >= this.maxMessageAttempts) {
      message.status = "failed";
      return;
    }

    message.status = "sending";

    // Retry with the same message ID
    this.outboxQueue.unshift(message);

    this.flushQueue();
  }

  handleMessage(data) {
    let packet;

    try {
      packet = typeof data === "string"
        ? JSON.parse(data)
        : data;
    } catch {
      console.error("Invalid server message");
      return;
    }

    switch (packet.type) {
      case "MESSAGE_ACK": {
        const { id, status } = packet.payload;

        const entry = this.inFlight.get(id);
        if (!entry) return;

        clearTimeout(entry.timer);
        this.inFlight.delete(id);

        entry.message.status =
          status === "failed" ? "failed" : "sent";

        break;
      }

      case "MESSAGE": {
        // Incoming message from another user
        this.messages.push({
          ...packet.payload,
          status: "sent"
        });

        break;
      }

      default:
        console.log("Unknown packet:", packet);
    }
  }

  // ---------------- SOCKET HELPERS ----------------

  sendPacket(packet) {
    try {
      if (!this.socket || !this.isConnected) {
        return false;
      }

      this.socket.send(JSON.stringify(packet));
      return true;
    } catch (error) {
      console.error("Socket send failed:", error);
      return false;
    }
  }

  sendControl(type, payload) {
    if (!this.sendPacket({ type, payload })) {
      const socket = this.socket;

      if (socket) {
        this.handleDisconnect(socket);

        try {
          socket.close();
        } catch {}
      }
    }
  }

  // ---------------- ROOM SUBSCRIPTIONS ----------------

  joinRoom(roomId) {
    this.rooms.add(roomId);

    if (this.isConnected) {
      this.sendControl("SUBSCRIBE", { roomId });
    }
  }

  leaveRoom(roomId) {
    this.rooms.delete(roomId);

    if (this.isConnected) {
      this.sendControl("UNSUBSCRIBE", { roomId });
    }
  }

  // ---------------- MANUAL DISCONNECT ----------------

  disconnect() {
    this.shouldReconnect = false;

    clearTimeout(this.reconnectTimer);
    this.reconnectTimer = null;

    const socket = this.socket;

    if (!socket) return;

    // Prevent close event from triggering reconnection
    this.socket = null;
    this.isConnected = false;

    // Keep unacknowledged messages queued
    const pending = [];

    for (const entry of this.inFlight.values()) {
      clearTimeout(entry.timer);

      if (entry.message.attempts >= this.maxMessageAttempts) {
        entry.message.status = "failed";
      } else {
        entry.message.status = "sending";
        pending.push(entry.message);
      }
    }

    this.inFlight.clear();

    this.outboxQueue = [
      ...pending,
      ...this.outboxQueue
    ];

    try {
      socket.close();
    } catch {}

    console.log("Manually disconnected");
  }
}


// -------------------- Test Cases --------------------
function runTests() {
  console.log("ChatClient boilerplate ready. Implement connect/sendMessage/disconnect.");
}

runTests();
