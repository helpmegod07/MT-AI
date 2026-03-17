import { eq, desc, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, githubCredentials, aiInteractions, codeFiles, learningEvents, executionResults, errorPatterns, improvementMetrics, commitHistory } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

/**
 * GitHub Credentials
 */
export async function getGitHubCredentials(userId: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(githubCredentials).where(eq(githubCredentials.userId, userId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function upsertGitHubCredentials(userId: number, patToken: string, username?: string) {
  const db = await getDb();
  if (!db) return;
  await db.insert(githubCredentials).values({ userId, patToken, username }).onDuplicateKeyUpdate({
    set: { patToken, username, updatedAt: new Date() },
  });
}

/**
 * AI Interactions
 */
export async function createAIInteraction(userId: number, inputText: string, inputType: 'text' | 'voice' | 'command', aiResponse?: string, emotion?: string) {
  const db = await getDb();
  if (!db) return;
  await db.insert(aiInteractions).values({ userId, inputText, inputType, aiResponse, emotion });
}

export async function getAIInteractionHistory(userId: number, limit = 50) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(aiInteractions).where(eq(aiInteractions.userId, userId)).orderBy(desc(aiInteractions.createdAt)).limit(limit);
}

/**
 * Code Files
 */
export async function saveCodeFile(userId: number, repoName: string, filePath: string, content: string, language?: string) {
  const db = await getDb();
  if (!db) return;
  await db.insert(codeFiles).values({ userId, repoName, filePath, content, language, fileSize: content.length }).onDuplicateKeyUpdate({
    set: { content, fileSize: content.length, updatedAt: new Date() },
  });
}

export async function getCodeFile(userId: number, repoName: string, filePath: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(codeFiles).where(and(eq(codeFiles.userId, userId), eq(codeFiles.repoName, repoName), eq(codeFiles.filePath, filePath))).limit(1);
  return result.length > 0 ? result[0]! : undefined;
}

/**
 * Learning Events
 */
export async function createLearningEvent(userId: number, eventType: 'error' | 'success' | 'improvement' | 'milestone' | 'pattern_detected', description: string, errorDetails?: any, resolution?: string, severity?: 'low' | 'medium' | 'high' | 'critical') {
  const db = await getDb();
  if (!db) return;
  await db.insert(learningEvents).values({ userId, eventType, description, errorDetails, resolution, severity });
}

export async function getLearningEvents(userId: number, limit = 100) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(learningEvents).where(eq(learningEvents.userId, userId)).orderBy(desc(learningEvents.createdAt)).limit(limit);
}

/**
 * Execution Results
 */
export async function createExecutionResult(userId: number, status: 'success' | 'error' | 'timeout' | 'syntax_error', output?: string, errorMessage?: string, errorType?: string, executionTime?: number) {
  const db = await getDb();
  if (!db) return;
  await db.insert(executionResults).values({ userId, status, output, errorMessage, errorType, executionTime });
}

export async function getExecutionResults(userId: number, limit = 50) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(executionResults).where(eq(executionResults.userId, userId)).orderBy(desc(executionResults.createdAt)).limit(limit);
}

/**
 * Error Patterns
 */
export async function getErrorPatterns(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(errorPatterns).where(eq(errorPatterns.userId, userId)).orderBy(desc(errorPatterns.frequency));
}

export async function updateErrorPattern(userId: number, errorType: string, patternStr: string, resolution?: string) {
  const db = await getDb();
  if (!db) return;
  const existing = await db.select().from(errorPatterns).where(and(eq(errorPatterns.userId, userId), eq(errorPatterns.errorType, errorType))).limit(1);
  if (existing.length > 0) {
    const pat = existing[0]!;
    await db.update(errorPatterns).set({ frequency: (pat.frequency || 0) + 1, lastOccurred: new Date() }).where(eq(errorPatterns.id, pat.id));
  } else {
    await db.insert(errorPatterns).values({ userId, errorType, pattern: patternStr, resolution, frequency: 1 });
  }
}

/**
 * Improvement Metrics
 */
export async function createImprovementMetric(userId: number, metricName: string, metricValue: string, category?: string) {
  const db = await getDb();
  if (!db) return;
  await db.insert(improvementMetrics).values({ userId, metricName, metricValue, category });
}

export async function getImprovementMetrics(userId: number, category?: string) {
  const db = await getDb();
  if (!db) return [];
  if (category) {
    return await db.select().from(improvementMetrics).where(and(eq(improvementMetrics.userId, userId), eq(improvementMetrics.category, category))).orderBy(desc(improvementMetrics.timestamp));
  }
  return await db.select().from(improvementMetrics).where(eq(improvementMetrics.userId, userId)).orderBy(desc(improvementMetrics.timestamp));
}

/**
 * Commit History
 */
export async function createCommitRecord(userId: number, repoName: string, commitSha: string, message?: string, filesChanged?: number, additions?: number, deletions?: number) {
  const db = await getDb();
  if (!db) return;
  await db.insert(commitHistory).values({ userId, repoName, commitSha, message, filesChanged, additions, deletions });
}

export async function getCommitHistory(userId: number, repoName?: string, limit = 50) {
  const db = await getDb();
  if (!db) return [];
  if (repoName) {
    return await db.select().from(commitHistory).where(and(eq(commitHistory.userId, userId), eq(commitHistory.repoName, repoName))).orderBy(desc(commitHistory.createdAt)).limit(limit);
  }
  return await db.select().from(commitHistory).where(eq(commitHistory.userId, userId)).orderBy(desc(commitHistory.createdAt)).limit(limit);
}
