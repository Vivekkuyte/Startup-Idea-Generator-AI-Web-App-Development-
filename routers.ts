import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { invokeLLM } from "./_core/llm";
import { storagePut } from "./storage";
import * as db from "./db";
import { TRPCError } from "@trpc/server";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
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

  ideas: router({
    // Generate a new idea using AI
    generate: protectedProcedure
      .input(
        z.object({
          industry: z.string().min(1),
          budget: z.string().min(1),
          skillLevel: z.string().min(1),
          audience: z.string().min(1),
        })
      )
      .mutation(async ({ ctx, input }) => {
        try {
          const prompt = `Generate a startup idea with the following parameters:
- Industry: ${input.industry}
- Budget: ${input.budget}
- Skill Level: ${input.skillLevel}
- Target Audience: ${input.audience}

Provide a JSON response with the following structure:
{
  "title": "Startup idea title",
  "problem": "The problem being solved",
  "solution": "The proposed solution",
  "targetMarket": "Target market description",
  "usp": "Unique selling proposition"
}`;

          const response = await invokeLLM({
            messages: [
              {
                role: "system",
                content: "You are an expert startup advisor. Generate innovative startup ideas based on user inputs. Always respond with valid JSON.",
              },
              {
                role: "user",
                content: prompt,
              },
            ],
            response_format: {
              type: "json_schema",
              json_schema: {
                name: "startup_idea",
                strict: true,
                schema: {
                  type: "object",
                  properties: {
                    title: { type: "string" },
                    problem: { type: "string" },
                    solution: { type: "string" },
                    targetMarket: { type: "string" },
                    usp: { type: "string" },
                  },
                  required: ["title", "problem", "solution", "targetMarket", "usp"],
                  additionalProperties: false,
                },
              },
            },
          });

          const content = response.choices[0]?.message.content;
          if (!content || typeof content !== "string") throw new Error("No response from LLM");

          const ideaData = JSON.parse(content);

          // Generate validation scores
          const demandScore = Math.random() * 100;
          const competitionScore = Math.random() * 100;
          const riskScore = Math.random() * 100;

          // Save idea to database
          const idea = await db.createIdea({
            userId: ctx.user.id,
            title: ideaData.title,
            problem: ideaData.problem,
            solution: ideaData.solution,
            targetMarket: ideaData.targetMarket,
            usp: ideaData.usp,
            industry: input.industry,
            budget: input.budget,
            skillLevel: input.skillLevel,
            audience: input.audience,
            demandScore: demandScore.toFixed(2) as any,
            competitionScore: competitionScore.toFixed(2) as any,
            riskScore: riskScore.toFixed(2) as any,
            isSaved: false,
          });

          if (!idea) throw new Error("Failed to save idea");

          // Generate monetization models
          const models = [
            { type: "subscription", revenue: Math.random() * 100000 },
            { type: "ads", revenue: Math.random() * 50000 },
            { type: "freemium", revenue: Math.random() * 75000 },
            { type: "marketplace", revenue: Math.random() * 120000 },
          ];

          for (const model of models) {
            await db.createMonetizationModel({
              ideaId: idea.id,
              modelType: model.type,
              description: `${model.type} monetization model for this startup`,
              estimatedRevenue: model.revenue.toFixed(2) as any,
              implementationComplexity: ["low", "medium", "high"][Math.floor(Math.random() * 3)],
            });
          }

          return idea;
        } catch (error) {
          console.error("Error generating idea:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to generate startup idea",
          });
        }
      }),

    // Get user's ideas
    getUserIdeas: protectedProcedure.query(async ({ ctx }) => {
      return db.getUserIdeas(ctx.user.id);
    }),

    // Get saved ideas
    getSavedIdeas: protectedProcedure.query(async ({ ctx }) => {
      return db.getSavedIdeas(ctx.user.id);
    }),

    // Get single idea
    getById: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const idea = await db.getIdeaById(input.id);
        if (!idea) throw new TRPCError({ code: "NOT_FOUND" });
        return idea;
      }),

    // Save/bookmark an idea
    save: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return db.updateIdea(input.id, { isSaved: true });
      }),

    // Delete an idea
    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return db.deleteIdea(input.id);
      }),
  }),

  monetization: router({
    // Get monetization models for an idea
    getModels: protectedProcedure
      .input(z.object({ ideaId: z.number() }))
      .query(async ({ input }) => {
        return db.getIdeaMonetizationModels(input.ideaId);
      }),
  }),

  validation: router({
    // Get validation metrics for an idea (already included in idea object)
    getMetrics: protectedProcedure
      .input(z.object({ ideaId: z.number() }))
      .query(async ({ input }) => {
        const idea = await db.getIdeaById(input.ideaId);
        if (!idea) throw new TRPCError({ code: "NOT_FOUND" });
        return {
          demandScore: idea.demandScore,
          competitionScore: idea.competitionScore,
          riskScore: idea.riskScore,
        };
      }),
  }),

  trends: router({
    // Get trend data for an idea (simulated)
    getTrendData: protectedProcedure
      .input(z.object({ ideaId: z.number() }))
      .query(async ({ input }) => {
        const idea = await db.getIdeaById(input.ideaId);
        if (!idea) throw new TRPCError({ code: "NOT_FOUND" });

        // Generate simulated trend data
        const trendScore = Math.random() * 100;
        const risingQueries = [
          `${idea.title} tutorial`,
          `best ${idea.title} tools`,
          `${idea.title} alternatives`,
          `how to use ${idea.title}`,
        ];

        const interestOverTime = Array.from({ length: 52 }, (_, i) => ({
          week: i + 1,
          interest: Math.floor(Math.random() * 100),
        }));

        return {
          trendScore,
          risingQueries,
          interestOverTime,
        };
      }),
  }),

  improvements: router({
    // Improve an idea using AI
    improve: protectedProcedure
      .input(z.object({ ideaId: z.number() }))
      .mutation(async ({ input }) => {
        const idea = await db.getIdeaById(input.ideaId);
        if (!idea) throw new TRPCError({ code: "NOT_FOUND" });

        try {
          const prompt = `Improve this startup idea:
Title: ${idea.title}
Problem: ${idea.problem}
Solution: ${idea.solution}
Target Market: ${idea.targetMarket}
USP: ${idea.usp}

Provide specific, actionable improvements in JSON format:
{
  "improvements": ["improvement 1", "improvement 2", ...],
  "refinedIdea": "A refined version of the idea"
}`;

          const response = await invokeLLM({
            messages: [
              {
                role: "system",
                content: "You are an expert startup advisor. Provide constructive improvements to startup ideas. Always respond with valid JSON.",
              },
              {
                role: "user",
                content: prompt,
              },
            ],
            response_format: {
              type: "json_schema",
              json_schema: {
                name: "idea_improvements",
                strict: true,
                schema: {
                  type: "object",
                  properties: {
                    improvements: { type: "array", items: { type: "string" } },
                    refinedIdea: { type: "string" },
                  },
                  required: ["improvements", "refinedIdea"],
                  additionalProperties: false,
                },
              },
            },
          });

          const content = response.choices[0]?.message.content;
          if (!content || typeof content !== "string") throw new Error("No response from LLM");

          const improvementData = JSON.parse(content);

          const improvement = await db.createIdeaImprovement({
            ideaId: idea.id,
            originalIdea: `${idea.title}: ${idea.solution}`,
            improvements: improvementData.improvements,
            refinedIdea: improvementData.refinedIdea,
          });

          return improvement;
        } catch (error) {
          console.error("Error improving idea:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to improve idea",
          });
        }
      }),

    // Get improvements for an idea
    getImprovements: protectedProcedure
      .input(z.object({ ideaId: z.number() }))
      .query(async ({ input }) => {
        return db.getIdeaImprovements(input.ideaId);
      }),
  }),

  comparisons: router({
    // Create a comparison
    create: protectedProcedure
      .input(
        z.object({
          name: z.string().min(1),
          ideaIds: z.array(z.number()).min(2),
          notes: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        return db.createComparison({
          userId: ctx.user.id,
          name: input.name,
          ideaIds: input.ideaIds,
          notes: input.notes,
        });
      }),

    // Get user's comparisons
    getUserComparisons: protectedProcedure.query(async ({ ctx }) => {
      return db.getUserComparisons(ctx.user.id);
    }),

    // Get single comparison
    getById: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return db.getComparisonById(input.id);
      }),

    // Delete comparison
    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return db.deleteComparison(input.id);
      }),
  }),

  niches: router({
    // Find niche opportunities
    find: protectedProcedure
      .input(
        z.object({
          industry: z.string().min(1),
          audience: z.string().min(1),
        })
      )
      .mutation(async ({ ctx, input }) => {
        try {
          const prompt = `Find 5 low-competition niche opportunities in the ${input.industry} industry for the ${input.audience} audience.

Respond with JSON:
{
  "niches": [
    {"name": "niche name", "description": "description", "competitionLevel": "low|medium|high", "opportunityScore": 0-100}
  ]
}`;

          const response = await invokeLLM({
            messages: [
              {
                role: "system",
                content: "You are an expert market analyst. Find underserved niche opportunities. Always respond with valid JSON.",
              },
              {
                role: "user",
                content: prompt,
              },
            ],
            response_format: {
              type: "json_schema",
              json_schema: {
                name: "niche_opportunities",
                strict: true,
                schema: {
                  type: "object",
                  properties: {
                    niches: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          name: { type: "string" },
                          description: { type: "string" },
                          competitionLevel: { type: "string" },
                          opportunityScore: { type: "number" },
                        },
                        required: ["name", "description", "competitionLevel", "opportunityScore"],
                        additionalProperties: false,
                      },
                    },
                  },
                  required: ["niches"],
                  additionalProperties: false,
                },
              },
            },
          });

          const content = response.choices[0]?.message.content;
          if (!content || typeof content !== "string") throw new Error("No response from LLM");

          const nichesData = JSON.parse(content);
          const savedNiches = [];

          for (const niche of nichesData.niches) {
            const saved = await db.createNicheOpportunity({
              userId: ctx.user.id,
              industry: input.industry,
              audience: input.audience,
              nicheName: niche.name,
              description: niche.description,
              competitionLevel: niche.competitionLevel,
              opportunityScore: niche.opportunityScore.toFixed(2) as any,
            });
            if (saved) savedNiches.push(saved);
          }

          return savedNiches;
        } catch (error) {
          console.error("Error finding niches:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to find niche opportunities",
          });
        }
      }),

    // Get user's niche opportunities
    getUserNiches: protectedProcedure.query(async ({ ctx }) => {
      return db.getUserNicheOpportunities(ctx.user.id);
    }),
  }),
});

export type AppRouter = typeof appRouter;
