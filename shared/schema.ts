import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const chatSessions = pgTable("chat_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  title: text("title").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const chatMessages = pgTable("chat_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionId: varchar("session_id").references(() => chatSessions.id).notNull(),
  role: text("role").notNull(), // 'user', 'assistant', 'system'
  content: text("content").notNull(),
  citations: text("citations").array(), // Array of Qur'an/Hadith references
  confidence: text("confidence"), // 'high', 'medium', 'low'
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const scholarSubmissions = pgTable("scholar_submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionId: varchar("session_id").references(() => chatSessions.id),
  messageId: varchar("message_id").references(() => chatMessages.id),
  userEmail: text("user_email").notNull(),
  question: text("question").notNull(),
  status: text("status").notNull().default('pending'), // 'pending', 'in_review', 'completed'
  scholarResponse: text("scholar_response"),
  submittedAt: timestamp("submitted_at").defaultNow().notNull(),
  respondedAt: timestamp("responded_at"),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  chatSessions: many(chatSessions),
}));

export const chatSessionsRelations = relations(chatSessions, ({ one, many }) => ({
  user: one(users, {
    fields: [chatSessions.userId],
    references: [users.id],
  }),
  messages: many(chatMessages),
  scholarSubmissions: many(scholarSubmissions),
}));

export const chatMessagesRelations = relations(chatMessages, ({ one, many }) => ({
  session: one(chatSessions, {
    fields: [chatMessages.sessionId],
    references: [chatSessions.id],
  }),
  scholarSubmissions: many(scholarSubmissions),
}));

export const scholarSubmissionsRelations = relations(scholarSubmissions, ({ one }) => ({
  session: one(chatSessions, {
    fields: [scholarSubmissions.sessionId],
    references: [chatSessions.id],
  }),
  message: one(chatMessages, {
    fields: [scholarSubmissions.messageId],
    references: [chatMessages.id],
  }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertChatSessionSchema = createInsertSchema(chatSessions).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertChatMessageSchema = createInsertSchema(chatMessages).omit({
  id: true,
  createdAt: true,
});

export const insertScholarSubmissionSchema = createInsertSchema(scholarSubmissions).omit({
  id: true,
  submittedAt: true,
  respondedAt: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type ChatSession = typeof chatSessions.$inferSelect;
export type InsertChatSession = z.infer<typeof insertChatSessionSchema>;

export type ChatMessage = typeof chatMessages.$inferSelect;
export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;

export type ScholarSubmission = typeof scholarSubmissions.$inferSelect;
export type InsertScholarSubmission = z.infer<typeof insertScholarSubmissionSchema>;
