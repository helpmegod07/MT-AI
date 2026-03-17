import { describe, expect, it, vi } from "vitest";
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

describe("learning.logEvent", () => {
  it("should log a success event", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.learning.logEvent({
      eventType: "success",
      description: "Successfully generated and executed code",
      severity: "low",
    });

    expect(result).toBeDefined();
    expect(result.success).toBe(true);
  });

  it("should log an error event with details", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.learning.logEvent({
      eventType: "error",
      description: "SyntaxError in generated code",
      errorDetails: {
        type: "SyntaxError",
        message: "Unexpected token",
        line: 5,
      },
      resolution: "Fixed by adding missing semicolon",
      severity: "medium",
    });

    expect(result).toBeDefined();
    expect(result.success).toBe(true);
  });

  it("should log an improvement event", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.learning.logEvent({
      eventType: "improvement",
      description: "Error handling accuracy improved by 15%",
      severity: "low",
    });

    expect(result).toBeDefined();
    expect(result.success).toBe(true);
  });

  it("should log a milestone event", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.learning.logEvent({
      eventType: "milestone",
      description: "Reached 85% code quality score",
      severity: "high",
    });

    expect(result).toBeDefined();
    expect(result.success).toBe(true);
  });

  it("should log a pattern detection event", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.learning.logEvent({
      eventType: "pattern_detected",
      description: "Detected common null reference pattern",
      severity: "medium",
    });

    expect(result).toBeDefined();
    expect(result.success).toBe(true);
  });
});

describe("learning.recordExecution", () => {
  it("should record a successful execution", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.learning.recordExecution({
      status: "success",
      output: "Hello, World!",
      executionTime: 125,
    });

    expect(result).toBeDefined();
    expect(result.success).toBe(true);
  });

  it("should record an execution error", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.learning.recordExecution({
      status: "error",
      errorMessage: "Cannot read property 'length' of undefined",
      errorType: "TypeError",
      executionTime: 45,
    });

    expect(result).toBeDefined();
    expect(result.success).toBe(true);
  });

  it("should record a syntax error", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.learning.recordExecution({
      status: "syntax_error",
      errorMessage: "Unexpected token }",
      errorType: "SyntaxError",
      executionTime: 10,
    });

    expect(result).toBeDefined();
    expect(result.success).toBe(true);
  });

  it("should record a timeout", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.learning.recordExecution({
      status: "timeout",
      errorMessage: "Execution exceeded 30 second limit",
      executionTime: 30000,
    });

    expect(result).toBeDefined();
    expect(result.success).toBe(true);
  });
});
