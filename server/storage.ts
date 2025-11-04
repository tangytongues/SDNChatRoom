import { 
  type User, 
  type InsertUser,
  type ChatRoom,
  type InsertChatRoom,
  type Message,
  type InsertMessage
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Room methods
  getRoom(id: string): Promise<ChatRoom | undefined>;
  getAllRooms(): Promise<ChatRoom[]>;
  createRoom(room: InsertChatRoom): Promise<ChatRoom>;
  updateRoom(id: string, updates: Partial<InsertChatRoom>): Promise<ChatRoom | undefined>;
  deleteRoom(id: string): Promise<boolean>;

  // Message methods
  getMessage(id: string): Promise<Message | undefined>;
  getMessagesByRoom(roomId: string, limit?: number): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;

  // Room statistics
  getRoomUserCount(roomId: string): Promise<number>;
  incrementRoomUserCount(roomId: string): Promise<void>;
  decrementRoomUserCount(roomId: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private rooms: Map<string, ChatRoom>;
  private messages: Map<string, Message>;
  private roomUserCounts: Map<string, number>;

  constructor() {
    this.users = new Map();
    this.rooms = new Map();
    this.messages = new Map();
    this.roomUserCounts = new Map();
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Room methods
  async getRoom(id: string): Promise<ChatRoom | undefined> {
    return this.rooms.get(id);
  }

  async getAllRooms(): Promise<ChatRoom[]> {
    return Array.from(this.rooms.values());
  }

  async createRoom(insertRoom: InsertChatRoom): Promise<ChatRoom> {
    const id = randomUUID();
    const room: ChatRoom = { 
      ...insertRoom, 
      id,
      isIsolated: insertRoom.isIsolated ?? 1
    };
    this.rooms.set(id, room);
    this.roomUserCounts.set(id, 0);
    return room;
  }

  async updateRoom(id: string, updates: Partial<InsertChatRoom>): Promise<ChatRoom | undefined> {
    const room = this.rooms.get(id);
    if (!room) return undefined;
    
    const updated: ChatRoom = { ...room, ...updates };
    this.rooms.set(id, updated);
    return updated;
  }

  async deleteRoom(id: string): Promise<boolean> {
    const deleted = this.rooms.delete(id);
    this.roomUserCounts.delete(id);
    return deleted;
  }

  // Message methods
  async getMessage(id: string): Promise<Message | undefined> {
    return this.messages.get(id);
  }

  async getMessagesByRoom(roomId: string, limit: number = 100): Promise<Message[]> {
    const roomMessages = Array.from(this.messages.values())
      .filter(msg => msg.roomId === roomId)
      .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
      .slice(-limit);
    return roomMessages;
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const id = randomUUID();
    const message: Message = { 
      ...insertMessage, 
      id,
      priority: insertMessage.priority ?? "normal",
      timestamp: new Date()
    };
    this.messages.set(id, message);
    return message;
  }

  // Room statistics
  async getRoomUserCount(roomId: string): Promise<number> {
    return this.roomUserCounts.get(roomId) || 0;
  }

  async incrementRoomUserCount(roomId: string): Promise<void> {
    const current = this.roomUserCounts.get(roomId) || 0;
    this.roomUserCounts.set(roomId, current + 1);
  }

  async decrementRoomUserCount(roomId: string): Promise<void> {
    const current = this.roomUserCounts.get(roomId) || 0;
    this.roomUserCounts.set(roomId, Math.max(0, current - 1));
  }
}

export const storage = new MemStorage();
