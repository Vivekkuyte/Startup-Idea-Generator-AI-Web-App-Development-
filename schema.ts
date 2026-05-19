import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, json, boolean } from "drizzle-orm/mysql-core";
import { relations } from "drizzle-orm";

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
 * Startup ideas table - stores generated and saved ideas
 */
export const ideas = mysqlTable("ideas", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  problem: text("problem"),
  solution: text("solution"),
  targetMarket: text("targetMarket"),
  usp: text("usp"),
  industry: varchar("industry", { length: 100 }),
  budget: varchar("budget", { length: 50 }),
  skillLevel: varchar("skillLevel", { length: 50 }),
  audience: text("audience"),
  demandScore: decimal("demandScore", { precision: 5, scale: 2 }),
  competitionScore: decimal("competitionScore", { precision: 5, scale: 2 }),
  riskScore: decimal("riskScore", { precision: 5, scale: 2 }),
  trendData: json("trendData"),
  isSaved: boolean("isSaved").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Idea = typeof ideas.$inferSelect;
export type InsertIdea = typeof ideas.$inferInsert;

/**
 * Monetization models for each idea
 */
export const monetizationModels = mysqlTable("monetizationModels", {
  id: int("id").autoincrement().primaryKey(),
  ideaId: int("ideaId").notNull(),
  modelType: varchar("modelType", { length: 50 }).notNull(), // subscription, ads, freemium, etc.
  description: text("description"),
  estimatedRevenue: decimal("estimatedRevenue", { precision: 12, scale: 2 }),
  implementationComplexity: varchar("implementationComplexity", { length: 50 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type MonetizationModel = typeof monetizationModels.$inferSelect;
export type InsertMonetizationModel = typeof monetizationModels.$inferInsert;

/**
 * Idea comparisons - for side-by-side comparison
 */
export const ideaComparisons = mysqlTable("ideaComparisons", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  ideaIds: json("ideaIds"), // Array of idea IDs
  notes: text("notes"),
  pdfUrl: varchar("pdfUrl", { length: 500 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type IdeaComparison = typeof ideaComparisons.$inferSelect;
export type InsertIdeaComparison = typeof ideaComparisons.$inferInsert;

/**
 * Trend data cache - stores fetched trend information
 */
export const trendCache = mysqlTable("trendCache", {
  id: int("id").autoincrement().primaryKey(),
  ideaId: int("ideaId").notNull(),
  keyword: varchar("keyword", { length: 255 }).notNull(),
  trendScore: decimal("trendScore", { precision: 5, scale: 2 }),
  risingQueries: json("risingQueries"),
  interestOverTime: json("interestOverTime"),
  fetchedAt: timestamp("fetchedAt").defaultNow().notNull(),
  expiresAt: timestamp("expiresAt"),
});

export type TrendCache = typeof trendCache.$inferSelect;
export type InsertTrendCache = typeof trendCache.$inferInsert;

/**
 * Idea improvements - stores AI-generated improvements
 */
export const ideaImprovements = mysqlTable("ideaImprovements", {
  id: int("id").autoincrement().primaryKey(),
  ideaId: int("ideaId").notNull(),
  originalIdea: text("originalIdea"),
  improvements: json("improvements"), // Array of improvement suggestions
  refinedIdea: text("refinedIdea"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type IdeaImprovement = typeof ideaImprovements.$inferSelect;
export type InsertIdeaImprovement = typeof ideaImprovements.$inferInsert;

/**
 * Niche opportunities - stores identified low-competition niches
 */
export const nicheOpportunities = mysqlTable("nicheOpportunities", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  industry: varchar("industry", { length: 100 }).notNull(),
  audience: text("audience"),
  nicheName: varchar("nicheName", { length: 255 }).notNull(),
  description: text("description"),
  competitionLevel: varchar("competitionLevel", { length: 50 }),
  opportunityScore: decimal("opportunityScore", { precision: 5, scale: 2 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type NicheOpportunity = typeof nicheOpportunities.$inferSelect;
export type InsertNicheOpportunity = typeof nicheOpportunities.$inferInsert;

/**
 * Relations
 */
export const ideasRelations = relations(ideas, ({ many }) => ({
  monetizationModels: many(monetizationModels),
  improvements: many(ideaImprovements),
}));

export const monetizationModelsRelations = relations(monetizationModels, ({ one }) => ({
  idea: one(ideas, {
    fields: [monetizationModels.ideaId],
    references: [ideas.id],
  }),
}));

export const ideaImprovementsRelations = relations(ideaImprovements, ({ one }) => ({
  idea: one(ideas, {
    fields: [ideaImprovements.ideaId],
    references: [ideas.id],
  }),
}));