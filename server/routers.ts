import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { invokeLLM } from "./_core/llm";
import { notifyOwner } from "./_core/notification";
import { createAIInteraction, getAIInteractionHistory, getGitHubCredentials, upsertGitHubCredentials, createLearningEvent, getErrorPatterns, createExecutionResult, getImprovementMetrics } from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // AI Chat and Learning
  ai: router({
    chat: protectedProcedure
      .input(z.object({
        message: z.string(),
        conversationHistory: z.array(z.object({
          role: z.enum(['user', 'assistant']),
          content: z.string(),
        })).optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const userId = ctx.user.id;

        try {
          // Build conversation context
          const messages = [
            { role: 'system' as const, content: 'You are Ghost, the MT-AI learning assistant. You help developers learn coding through interactive conversations. Be concise, helpful, and encouraging. Under 100 words.' },
            ...(input.conversationHistory || []),
            { role: 'user' as const, content: input.message },
          ];

          // Call LLM for response
          const response = await invokeLLM({
            messages: messages as any,
          });

          const reply = String(response.choices[0]?.message?.content || 'I encountered an issue processing your request.');

          // Log interaction
          await createAIInteraction(userId, input.message, 'text', reply, 'talking');

          // Notify owner of significant interactions
          if (input.message.toLowerCase().includes('error') || input.message.toLowerCase().includes('bug')) {
            await notifyOwner({
              title: 'AI Learning: Error Discussion',
              content: `User asked about: ${input.message.substring(0, 100)}`,
            });
          }

          return {
            reply,
            emotion: 'idle',
          };
        } catch (error) {
          console.error('Error in AI chat:', error);
          const errorReply = 'I encountered an error. Please try again.';
          await createAIInteraction(userId, input.message, 'text', errorReply, 'idle');
          return {
            reply: errorReply,
            emotion: 'idle',
          };
        }
      }),

    getHistory: protectedProcedure
      .query(async ({ ctx }) => {
        return await getAIInteractionHistory(ctx.user.id, 50);
      }),

    getMetrics: protectedProcedure
      .query(async ({ ctx }) => {
        const errorPatterns = await getErrorPatterns(ctx.user.id);
        const metrics = await getImprovementMetrics(ctx.user.id);
        return { errorPatterns, metrics };
      }),
  }),

  // GitHub Integration
  github: router({
    storeCredentials: protectedProcedure
      .input(z.object({
        patToken: z.string(),
        username: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        await upsertGitHubCredentials(ctx.user.id, input.patToken, input.username);
        await notifyOwner({
          title: 'GitHub Integration',
          content: `User ${ctx.user.name || ctx.user.email} connected GitHub PAT`,
        });
        return { success: true };
      }),

    getCredentials: protectedProcedure
      .query(async ({ ctx }) => {
        const creds = await getGitHubCredentials(ctx.user.id);
        return creds ? { hasCredentials: true, username: creds.username } : { hasCredentials: false };
      }),
  }),

  // Learning Events
  learning: router({
    logEvent: protectedProcedure
      .input(z.object({
        eventType: z.enum(['error', 'success', 'improvement', 'milestone', 'pattern_detected']),
        description: z.string(),
        errorDetails: z.any().optional(),
        resolution: z.string().optional(),
        severity: z.enum(['low', 'medium', 'high', 'critical']).optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        await createLearningEvent(
          ctx.user.id,
          input.eventType,
          input.description,
          input.errorDetails,
          input.resolution,
          input.severity,
        );

        // Notify owner of significant events
        if (input.severity === 'high' || input.severity === 'critical') {
          await notifyOwner({
            title: `AI Learning Alert: ${input.eventType}`,
            content: input.description,
          });
        }

        return { success: true };
      }),

    recordExecution: protectedProcedure
      .input(z.object({
        status: z.enum(['success', 'error', 'timeout', 'syntax_error']),
        output: z.string().optional(),
        errorMessage: z.string().optional(),
        errorType: z.string().optional(),
        executionTime: z.number().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        await createExecutionResult(
          ctx.user.id,
          input.status,
          input.output,
          input.errorMessage,
          input.errorType,
          input.executionTime,
        );
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
