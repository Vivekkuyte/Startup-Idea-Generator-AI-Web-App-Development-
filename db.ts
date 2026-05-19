import { eq, and, desc, asc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, ideas, monetizationModels, ideaComparisons, trendCache, ideaImprovements, nicheOpportunities, Idea, InsertIdea, MonetizationModel, InsertMonetizationModel, IdeaComparison, InsertIdeaComparison, TrendCache, InsertTrendCache, IdeaImprovement, InsertIdeaImprovement, NicheOpportunity, InsertNicheOpportunity } from "../drizzle/schema";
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

// ============ Ideas Queries ============

export async function createIdea(input: InsertIdea): Promise<Idea | null> {
  const db = await getDb();
  if (!db) return null;
  const result = await db.insert(ideas).values(input) as any;
  if (!result.insertId) return null;
  return getIdeaById(Number(result.insertId));
}

export async function getIdeaById(id: number): Promise<Idea | null> {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(ideas).where(eq(ideas.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getUserIdeas(userId: number): Promise<Idea[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(ideas).where(eq(ideas.userId, userId)).orderBy(desc(ideas.createdAt));
}

export async function getSavedIdeas(userId: number): Promise<Idea[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(ideas).where(and(eq(ideas.userId, userId), eq(ideas.isSaved, true))).orderBy(desc(ideas.createdAt));
}

export async function updateIdea(id: number, updates: Partial<InsertIdea>): Promise<Idea | null> {
  const db = await getDb();
  if (!db) return null;
  await db.update(ideas).set(updates).where(eq(ideas.id, id));
  return getIdeaById(id);
}

export async function deleteIdea(id: number): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;
  await db.delete(ideas).where(eq(ideas.id, id));
  return true;
}

// ============ Monetization Models Queries ============

export async function createMonetizationModel(input: InsertMonetizationModel): Promise<MonetizationModel | null> {
  const db = await getDb();
  if (!db) return null;
  const result = await db.insert(monetizationModels).values(input) as any;
  if (!result.insertId) return null;
  return getMonetizationModelById(Number(result.insertId));
}

export async function getMonetizationModelById(id: number): Promise<MonetizationModel | null> {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(monetizationModels).where(eq(monetizationModels.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getIdeaMonetizationModels(ideaId: number): Promise<MonetizationModel[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(monetizationModels).where(eq(monetizationModels.ideaId, ideaId));
}

// ============ Idea Comparisons Queries ============

export async function createComparison(input: InsertIdeaComparison): Promise<IdeaComparison | null> {
  const db = await getDb();
  if (!db) return null;
  const result = await db.insert(ideaComparisons).values(input) as any;
  if (!result.insertId) return null;
  return getComparisonById(Number(result.insertId));
}

export async function getComparisonById(id: number): Promise<IdeaComparison | null> {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(ideaComparisons).where(eq(ideaComparisons.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getUserComparisons(userId: number): Promise<IdeaComparison[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(ideaComparisons).where(eq(ideaComparisons.userId, userId)).orderBy(desc(ideaComparisons.createdAt));
}

export async function updateComparison(id: number, updates: Partial<InsertIdeaComparison>): Promise<IdeaComparison | null> {
  const db = await getDb();
  if (!db) return null;
  await db.update(ideaComparisons).set(updates).where(eq(ideaComparisons.id, id));
  return getComparisonById(id);
}

export async function deleteComparison(id: number): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;
  await db.delete(ideaComparisons).where(eq(ideaComparisons.id, id));
  return true;
}

// ============ Trend Cache Queries ============

export async function createTrendCache(input: InsertTrendCache): Promise<TrendCache | null> {
  const db = await getDb();
  if (!db) return null;
  const result = await db.insert(trendCache).values(input) as any;
  if (!result.insertId) return null;
  return getTrendCacheById(Number(result.insertId));
}

export async function getTrendCacheById(id: number): Promise<TrendCache | null> {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(trendCache).where(eq(trendCache.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getTrendCacheByKeyword(keyword: string): Promise<TrendCache | null> {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(trendCache).where(eq(trendCache.keyword, keyword)).limit(1);
  return result.length > 0 ? result[0] : null;
}

// ============ Idea Improvements Queries ============

export async function createIdeaImprovement(input: InsertIdeaImprovement): Promise<IdeaImprovement | null> {
  const db = await getDb();
  if (!db) return null;
  const result = await db.insert(ideaImprovements).values(input) as any;
  if (!result.insertId) return null;
  return getIdeaImprovementById(Number(result.insertId));
}

export async function getIdeaImprovementById(id: number): Promise<IdeaImprovement | null> {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(ideaImprovements).where(eq(ideaImprovements.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getIdeaImprovements(ideaId: number): Promise<IdeaImprovement[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(ideaImprovements).where(eq(ideaImprovements.ideaId, ideaId)).orderBy(desc(ideaImprovements.createdAt));
}

// ============ Niche Opportunities Queries ============

export async function createNicheOpportunity(input: InsertNicheOpportunity): Promise<NicheOpportunity | null> {
  const db = await getDb();
  if (!db) return null;
  const result = await db.insert(nicheOpportunities).values(input) as any;
  if (!result.insertId) return null;
  return getNicheOpportunityById(Number(result.insertId));
}

export async function getNicheOpportunityById(id: number): Promise<NicheOpportunity | null> {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(nicheOpportunities).where(eq(nicheOpportunities.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getUserNicheOpportunities(userId: number): Promise<NicheOpportunity[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(nicheOpportunities).where(eq(nicheOpportunities.userId, userId)).orderBy(desc(nicheOpportunities.createdAt));
}
