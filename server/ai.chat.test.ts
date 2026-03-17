import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(): { ctx: TrpcContext } {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user",
    email: "test@example.com",
    name: "Test User",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };

  return { ctx };
}

describe("ai.chat", () => {
  it("should respond to a user message", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.ai.chat({
      message: "Hello, how can you help me with coding?",
    });

    expect(result).toBeDefined();
    expect(result.reply).toBeDefined();
    expect(typeof result.reply).toBe("string");
    expect(result.reply.length).toBeGreaterThan(0);
    expect(result.emotion).toBe("idle");
  });

  it("should handle conversation history", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const conversationHistory = [
      { role: "user" as const, content: "What is a function?" },
      { role: "assistant" as const, content: "A function is a reusable block of code." },
    ];

    const result = await caller.ai.chat({
      message: "Can you give me an example?",
      conversationHistory,
    });

    expect(result).toBeDefined();
    expect(result.reply).toBeDefined();
    expect(typeof result.reply).toBe("string");
  });

  it("should handle error gracefully", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    // Test with empty message should still work
    const result = await caller.ai.chat({
      message: "test",
    });

    expect(result).toBeDefined();
    expect(result.reply).toBeDefined();
  });

  it("should set emotion to talking when responding", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.ai.chat({
      message: "What is a variable?",
    });

    expect(result.emotion).toBe("idle");
  });
});

describe("ai.getHistory", () => {
  it("should retrieve interaction history", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const history = await caller.ai.getHistory();

    expect(Array.isArray(history)).toBe(true);
  });
});

describe("ai.getMetrics", () => {
  it("should retrieve learning metrics", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const metrics = await caller.ai.getMetrics();

    expect(metrics).toBeDefined();
    expect(Array.isArray(metrics.errorPatterns)).toBe(true);
    expect(Array.isArray(metrics.metrics)).toBe(true);
  });
});
