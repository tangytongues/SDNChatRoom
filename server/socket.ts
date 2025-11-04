import { Server as SocketIOServer } from "socket.io";
import { Server as HTTPServer } from "http";
import { storage } from "./storage";
import type { Message } from "@shared/schema";

// SDN simulation state
interface RoomMetrics {
  messageCount: number;
  lastMessageTime: number;
  bandwidthUsage: number;
  messagesPerSecond: number;
}

interface QueuedMessage {
  message: Message;
  priority: string;
  timestamp: number;
}

class SDNController {
  private roomMetrics: Map<string, RoomMetrics> = new Map();
  private messageQueues: Map<string, QueuedMessage[]> = new Map();
  private bandwidthLimits: Map<string, number> = new Map();

  // Initialize metrics for a room
  initializeRoom(roomId: string, bandwidthLimit: number) {
    this.roomMetrics.set(roomId, {
      messageCount: 0,
      lastMessageTime: Date.now(),
      bandwidthUsage: 0,
      messagesPerSecond: 0,
    });
    this.messageQueues.set(roomId, []);
    this.bandwidthLimits.set(roomId, bandwidthLimit);
  }

  // Simulate bandwidth calculation (rough estimate: ~1KB per message)
  private calculateBandwidth(messageCount: number, timeWindow: number): number {
    const avgMessageSize = 1; // KB
    const bandwidth = (messageCount * avgMessageSize * 8) / (timeWindow / 1000); // Kbps
    return bandwidth / 1000; // Convert to Mbps
  }

  // Update metrics when a message is sent
  updateMetrics(roomId: string) {
    const metrics = this.roomMetrics.get(roomId);
    if (!metrics) return;

    const now = Date.now();
    const timeDiff = (now - metrics.lastMessageTime) / 1000; // seconds

    metrics.messageCount++;
    metrics.lastMessageTime = now;
    
    // Calculate messages per second (rolling average)
    if (timeDiff > 0) {
      metrics.messagesPerSecond = 1 / timeDiff;
    }

    // Calculate bandwidth usage (simulated)
    metrics.bandwidthUsage = this.calculateBandwidth(metrics.messageCount, 60000); // last minute

    this.roomMetrics.set(roomId, metrics);
  }

  // Check if room has bandwidth available
  async checkBandwidth(roomId: string): Promise<boolean> {
    const room = await storage.getRoom(roomId);
    if (!room) return false;

    const metrics = this.roomMetrics.get(roomId);
    if (!metrics) return true;

    return metrics.bandwidthUsage < room.bandwidthLimit;
  }

  // Apply rate limiting based on bandwidth
  async applyRateLimit(roomId: string, callback: () => void) {
    const room = await storage.getRoom(roomId);
    if (!room) {
      callback();
      return;
    }

    const metrics = this.roomMetrics.get(roomId);
    if (!metrics) {
      callback();
      return;
    }

    // Simulate delay based on current usage vs limit
    const utilizationRatio = metrics.bandwidthUsage / room.bandwidthLimit;
    const delay = utilizationRatio > 0.8 ? Math.min(100 * utilizationRatio, 500) : 0;

    setTimeout(callback, delay);
  }

  // Priority queue for QoS
  async enqueueMessage(roomId: string, message: Message) {
    const queue = this.messageQueues.get(roomId) || [];
    queue.push({
      message,
      priority: message.priority,
      timestamp: Date.now(),
    });

    // Sort by priority: high > normal > low
    const priorityOrder = { high: 3, normal: 2, low: 1 };
    queue.sort((a, b) => {
      const priorityDiff = (priorityOrder[b.priority as keyof typeof priorityOrder] || 2) - 
                          (priorityOrder[a.priority as keyof typeof priorityOrder] || 2);
      if (priorityDiff !== 0) return priorityDiff;
      return a.timestamp - b.timestamp; // FIFO for same priority
    });

    this.messageQueues.set(roomId, queue);
  }

  // Process message queue
  async dequeueMessage(roomId: string): Promise<QueuedMessage | undefined> {
    const queue = this.messageQueues.get(roomId);
    if (!queue || queue.length === 0) return undefined;

    const message = queue.shift();
    this.messageQueues.set(roomId, queue);
    return message;
  }

  // Get current metrics for a room
  getMetrics(roomId: string): RoomMetrics | undefined {
    return this.roomMetrics.get(roomId);
  }

  // Get all metrics for monitoring
  getAllMetrics(): Map<string, RoomMetrics> {
    return this.roomMetrics;
  }
}

export function setupSocket(httpServer: HTTPServer): SocketIOServer {
  const io = new SocketIOServer(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  const sdnController = new SDNController();

  io.on("connection", (socket) => {
    console.log(`Client connected: ${socket.id}`);

    // Join a room
    socket.on("join_room", async (data: { roomId: string; username: string }) => {
      try {
        const { roomId, username } = data;
        
        // Get room details
        const room = await storage.getRoom(roomId);
        if (!room) {
          socket.emit("error", { message: "Room not found" });
          return;
        }

        // Initialize SDN metrics if not exists
        if (!sdnController.getMetrics(roomId)) {
          sdnController.initializeRoom(roomId, room.bandwidthLimit);
        }

        // Join the Socket.io room
        socket.join(roomId);
        await storage.incrementRoomUserCount(roomId);

        // Store user info in socket
        socket.data.roomId = roomId;
        socket.data.username = username;

        // Get recent messages
        const messages = await storage.getMessagesByRoom(roomId, 50);

        // Get room info with user count
        const userCount = await storage.getRoomUserCount(roomId);
        const metrics = sdnController.getMetrics(roomId);

        // Send room info to the user
        socket.emit("room_joined", {
          room: { ...room, userCount },
          messages,
          metrics: {
            bandwidthUsage: metrics?.bandwidthUsage || 0,
            messagesPerSecond: metrics?.messagesPerSecond || 0,
          },
        });

        // Notify others in the room
        socket.to(roomId).emit("user_joined", {
          username,
          userCount,
        });

        console.log(`${username} joined room: ${room.name}`);
      } catch (error) {
        console.error("Error joining room:", error);
        socket.emit("error", { message: "Failed to join room" });
      }
    });

    // Send a message
    socket.on("send_message", async (data: { 
      roomId: string; 
      content: string;
      userId: string;
      username: string;
      priority?: string;
    }) => {
      try {
        const { roomId, content, userId, username, priority = "normal" } = data;

        // Check bandwidth availability (SDN simulation)
        const hasbandwidth = await sdnController.checkBandwidth(roomId);
        if (!hasbandwidth) {
          socket.emit("error", { 
            message: "Bandwidth limit exceeded. Message queued." 
          });
        }

        // Create message
        const message = await storage.createMessage({
          roomId,
          userId,
          username,
          content,
          priority,
        });

        // Apply QoS - enqueue message
        await sdnController.enqueueMessage(roomId, message);

        // Update metrics
        sdnController.updateMetrics(roomId);

        // Process message with rate limiting (SDN simulation)
        sdnController.applyRateLimit(roomId, async () => {
          const queuedMsg = await sdnController.dequeueMessage(roomId);
          if (queuedMsg) {
            // Broadcast to room
            io.to(roomId).emit("new_message", queuedMsg.message);

            // Send updated metrics
            const metrics = sdnController.getMetrics(roomId);
            io.to(roomId).emit("metrics_update", {
              bandwidthUsage: metrics?.bandwidthUsage || 0,
              messagesPerSecond: metrics?.messagesPerSecond || 0,
            });
          }
        });

        console.log(`Message sent in room ${roomId} by ${username}`);
      } catch (error) {
        console.error("Error sending message:", error);
        socket.emit("error", { message: "Failed to send message" });
      }
    });

    // Leave room
    socket.on("leave_room", async () => {
      const roomId = socket.data.roomId;
      const username = socket.data.username;

      if (roomId) {
        socket.leave(roomId);
        await storage.decrementRoomUserCount(roomId);

        const userCount = await storage.getRoomUserCount(roomId);

        // Notify others
        socket.to(roomId).emit("user_left", {
          username,
          userCount,
        });

        console.log(`${username} left room: ${roomId}`);
      }
    });

    // Get live metrics for all rooms
    socket.on("get_metrics", () => {
      const allMetrics = sdnController.getAllMetrics();
      const metricsArray = Array.from(allMetrics.entries()).map(([roomId, metrics]) => ({
        roomId,
        ...metrics,
      }));
      socket.emit("all_metrics", metricsArray);
    });

    // Disconnect
    socket.on("disconnect", async () => {
      const roomId = socket.data.roomId;
      const username = socket.data.username;

      if (roomId) {
        await storage.decrementRoomUserCount(roomId);
        const userCount = await storage.getRoomUserCount(roomId);

        socket.to(roomId).emit("user_left", {
          username,
          userCount,
        });
      }

      console.log(`Client disconnected: ${socket.id}`);
    });
  });

  // Broadcast global metrics every 5 seconds
  setInterval(() => {
    const allMetrics = sdnController.getAllMetrics();
    const metricsArray = Array.from(allMetrics.entries()).map(([roomId, metrics]) => ({
      roomId,
      ...metrics,
    }));
    io.emit("global_metrics_update", metricsArray);
  }, 5000);

  return io;
}
