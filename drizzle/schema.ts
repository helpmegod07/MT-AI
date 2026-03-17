import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, json, decimal, boolean } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * GitHub credentials storage for secure PAT management
 */
export const githubCredentials = mysqlTable("github_credentials", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  patToken: text("patToken").notNull(), // Should be encrypted in production
  username: varchar("username", { length: 255 }),
  isEncrypted: boolean("isEncrypted").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type GitHubCredential = typeof githubCredentials.$inferSelect;
export type InsertGitHubCredential = typeof githubCredentials.$inferInsert;

/**
 * AI interactions - stores chat history and voice commands
 */
export const aiInteractions = mysqlTable("ai_interactions", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  inputText: text("inputText").notNull(),
  inputType: mysqlEnum("inputType", ["text", "voice", "command"]).default("text").notNull(),
  aiResponse: text("aiResponse"),
  emotion: varchar("emotion", { length: 50 }).default("idle"), // idle, listening, thinking, talking
  confidence: decimal("confidence", { precision: 3, scale: 2 }), // 0.00 to 1.00
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type AIInteraction = typeof aiInteractions.$inferSelect;
export type InsertAIInteraction = typeof aiInteractions.$inferInsert;

/**
 * Code files - tracks repository files and their content
 */
export const codeFiles = mysqlTable("code_files", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  repoName: varchar("repoName", { length: 255 }).notNull(),
  filePath: varchar("filePath", { length: 512 }).notNull(),
  content: text("content"),
  language: varchar("language", { length: 50 }),
  fileSize: int("fileSize"),
  sha: varchar("sha", { length: 40 }), // GitHub commit SHA
  lastModified: timestamp("lastModified"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CodeFile = typeof codeFiles.$inferSelect;
export type InsertCodeFile = typeof codeFiles.$inferInsert;

/**
 * Learning events - tracks AI mistakes, improvements, and learning milestones
 */
export const learningEvents = mysqlTable("learning_events", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  eventType: mysqlEnum("eventType", ["error", "success", "improvement", "milestone", "pattern_detected"]).notNull(),
  description: text("description").notNull(),
  errorDetails: json("errorDetails"), // Stores error stack, type, message
  resolution: text("resolution"), // How the error was resolved
  codeFileId: int("codeFileId"),
  severity: mysqlEnum("severity", ["low", "medium", "high", "critical"]).default("medium"),
  tags: json("tags"), // Array of tags for categorization
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type LearningEvent = typeof learningEvents.$inferSelect;
export type InsertLearningEvent = typeof learningEvents.$inferInsert;

/**
 * Execution results - stores code execution feedback for learning
 */
export const executionResults = mysqlTable("execution_results", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  codeFileId: int("codeFileId"),
  status: mysqlEnum("status", ["success", "error", "timeout", "syntax_error"]).notNull(),
  output: text("output"),
  errorMessage: text("errorMessage"),
  errorType: varchar("errorType", { length: 100 }),
  executionTime: int("executionTime"), // milliseconds
  language: varchar("language", { length: 50 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ExecutionResult = typeof executionResults.$inferSelect;
export type InsertExecutionResult = typeof executionResults.$inferInsert;

/**
 * Improvement metrics - tracks AI learning progress and statistics
 */
export const improvementMetrics = mysqlTable("improvement_metrics", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  metricName: varchar("metricName", { length: 100 }).notNull(),
  metricValue: decimal("metricValue", { precision: 10, scale: 4 }).notNull(),
  previousValue: decimal("previousValue", { precision: 10, scale: 4 }),
  percentageChange: decimal("percentageChange", { precision: 5, scale: 2 }),
  category: varchar("category", { length: 50 }), // success_rate, error_reduction, code_quality, etc
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export type ImprovementMetric = typeof improvementMetrics.$inferSelect;
export type InsertImprovementMetric = typeof improvementMetrics.$inferInsert;

/**
 * Error patterns - stores analyzed error patterns for reinforcement learning
 */
export const errorPatterns = mysqlTable("error_patterns", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  errorType: varchar("errorType", { length: 100 }).notNull(),
  pattern: text("pattern").notNull(), // Regex or description of the pattern
  frequency: int("frequency").default(1), // How many times this pattern occurred
  resolution: text("resolution"), // Common resolution for this pattern
  successRate: decimal("successRate", { precision: 3, scale: 2 }).default("0.00"), // 0.00 to 1.00
  lastOccurred: timestamp("lastOccurred"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ErrorPattern = typeof errorPatterns.$inferSelect;
export type InsertErrorPattern = typeof errorPatterns.$inferInsert;

/**
 * Commit history - tracks successful commits to repositories
 */
export const commitHistory = mysqlTable("commit_history", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  repoName: varchar("repoName", { length: 255 }).notNull(),
  commitSha: varchar("commitSha", { length: 40 }).notNull(),
  message: text("message"),
  filesChanged: int("filesChanged"),
  additions: int("additions"),
  deletions: int("deletions"),
  status: mysqlEnum("status", ["pending", "success", "failed"]).default("pending"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type CommitHistory = typeof commitHistory.$inferSelect;
export type InsertCommitHistory = typeof commitHistory.$inferInsert;