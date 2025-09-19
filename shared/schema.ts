import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// File upload schemas
export const uploadedFiles = pgTable("uploaded_files", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  filename: text("filename").notNull(),
  originalName: text("original_name").notNull(),
  mimeType: text("mime_type").notNull(),
  size: text("size").notNull(),
  content: text("content").notNull(), // Extracted text content
  uploadedAt: timestamp("uploaded_at").defaultNow().notNull(),
});

export const insertFileSchema = createInsertSchema(uploadedFiles).pick({
  filename: true,
  originalName: true,
  mimeType: true,
  size: true,
  content: true,
});

export type InsertFile = z.infer<typeof insertFileSchema>;
export type UploadedFile = typeof uploadedFiles.$inferSelect;

// AI Processing schemas
export const aiProcessingSchema = z.object({
  fileIds: z.array(z.string()).min(1, "At least one file must be selected"),
  prompt: z.string().optional(),
});

export type AIProcessingRequest = z.infer<typeof aiProcessingSchema>;

// Response schemas
export const notesResponseSchema = z.object({
  notes: z.string(),
  summary: z.string(),
  keyPoints: z.array(z.string()),
});

export const summarizeResponseSchema = z.object({
  summary: z.string(),
  bulletPoints: z.array(z.string()),
  keyTopics: z.array(z.string()),
});

export const questionSchema = z.object({
  id: z.string(),
  question: z.string(),
  type: z.enum(["multiple-choice", "short-answer", "essay"]),
  difficulty: z.enum(["easy", "medium", "hard"]),
  options: z.array(z.string()).optional(),
  correctAnswer: z.string().optional(),
});

export const questionsResponseSchema = z.object({
  questions: z.array(questionSchema),
  totalQuestions: z.number(),
});

export const quizQuestionSchema = z.object({
  id: z.string(),
  question: z.string(),
  options: z.array(z.string()),
  correctAnswer: z.number(), // Index of correct option
  explanation: z.string().optional(),
});

export const quizResponseSchema = z.object({
  questions: z.array(quizQuestionSchema),
  timeLimit: z.number().optional(), // in minutes
});

export type NotesResponse = z.infer<typeof notesResponseSchema>;
export type SummarizeResponse = z.infer<typeof summarizeResponseSchema>;
export type Question = z.infer<typeof questionSchema>;
export type QuestionsResponse = z.infer<typeof questionsResponseSchema>;
export type QuizQuestion = z.infer<typeof quizQuestionSchema>;
export type QuizResponse = z.infer<typeof quizResponseSchema>;
