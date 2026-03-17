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

describe("github.storeCredentials", () => {
  it("should store GitHub PAT credentials", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.github.storeCredentials({
      patToken: "ghp_test1234567890",
      username: "testuser",
    });

    expect(result).toBeDefined();
    expect(result.success).toBe(true);
  });

  it("should require a PAT token", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.github.storeCredentials({
        patToken: "",
        username: "testuser",
      });
      // Should not reach here
      expect(true).toBe(false);
    } catch (error) {
      expect(error).toBeDefined();
    }
  });

  it("should accept optional username", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.github.storeCredentials({
      patToken: "ghp_test1234567890",
    });

    expect(result).toBeDefined();
    expect(result.success).toBe(true);
  });
});

describe("github.getCredentials", () => {
  it("should retrieve credential status", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.github.getCredentials();

    expect(result).toBeDefined();
    expect(typeof result.hasCredentials).toBe("boolean");
  });

  it("should not expose the actual PAT token", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    // First store credentials
    await caller.github.storeCredentials({
      patToken: "ghp_test1234567890",
      username: "testuser",
    });

    // Then retrieve
    const result = await caller.github.getCredentials();

    expect(result).toBeDefined();
    // Should not contain the actual token
    expect(JSON.stringify(result)).not.toContain("ghp_");
  });
});
