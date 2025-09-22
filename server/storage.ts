import { 
  type User, 
  type InsertUser,
  type ChatSession,
  type InsertChatSession,
  type ChatMessage,
  type InsertChatMessage,
  type ScholarSubmission,
  type InsertScholarSubmission,
  users,
  chatSessions,
  chatMessages,
  scholarSubmissions
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Chat session methods
  createChatSession(session: InsertChatSession): Promise<ChatSession>;
  getChatSession(id: string): Promise<ChatSession | undefined>;
  getUserChatSessions(userId: string): Promise<ChatSession[]>;
  updateChatSession(id: string, title: string): Promise<ChatSession | undefined>;
  
  // Chat message methods
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  getSessionMessages(sessionId: string): Promise<ChatMessage[]>;
  
  // Scholar submission methods
  createScholarSubmission(submission: InsertScholarSubmission): Promise<ScholarSubmission>;
  getScholarSubmission(id: string): Promise<ScholarSubmission | undefined>;
  updateScholarSubmissionStatus(id: string, status: string, response?: string): Promise<ScholarSubmission | undefined>;
}

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  // Chat session methods
  async createChatSession(session: InsertChatSession): Promise<ChatSession> {
    const [chatSession] = await db
      .insert(chatSessions)
      .values(session)
      .returning();
    return chatSession;
  }

  async getChatSession(id: string): Promise<ChatSession | undefined> {
    const [session] = await db.select().from(chatSessions).where(eq(chatSessions.id, id));
    return session || undefined;
  }

  async getUserChatSessions(userId: string): Promise<ChatSession[]> {
    return await db.select()
      .from(chatSessions)
      .where(eq(chatSessions.userId, userId))
      .orderBy(desc(chatSessions.updatedAt));
  }

  async updateChatSession(id: string, title: string): Promise<ChatSession | undefined> {
    const [session] = await db
      .update(chatSessions)
      .set({ title, updatedAt: new Date() })
      .where(eq(chatSessions.id, id))
      .returning();
    return session || undefined;
  }

  // Chat message methods
  async createChatMessage(message: InsertChatMessage): Promise<ChatMessage> {
    const [chatMessage] = await db
      .insert(chatMessages)
      .values(message)
      .returning();
    return chatMessage;
  }

  async getSessionMessages(sessionId: string): Promise<ChatMessage[]> {
    return await db.select()
      .from(chatMessages)
      .where(eq(chatMessages.sessionId, sessionId))
      .orderBy(chatMessages.createdAt);
  }

  // Scholar submission methods
  async createScholarSubmission(submission: InsertScholarSubmission): Promise<ScholarSubmission> {
    const [scholarSubmission] = await db
      .insert(scholarSubmissions)
      .values(submission)
      .returning();
    return scholarSubmission;
  }

  async getScholarSubmission(id: string): Promise<ScholarSubmission | undefined> {
    const [submission] = await db.select().from(scholarSubmissions).where(eq(scholarSubmissions.id, id));
    return submission || undefined;
  }

  async updateScholarSubmissionStatus(id: string, status: string, response?: string): Promise<ScholarSubmission | undefined> {
    const [submission] = await db
      .update(scholarSubmissions)
      .set({ 
        status, 
        scholarResponse: response,
        respondedAt: response ? new Date() : undefined 
      })
      .where(eq(scholarSubmissions.id, id))
      .returning();
    return submission || undefined;
  }
}

export const storage = new DatabaseStorage();
