import "server-only";

import { cacheLife } from "next/cache";
import { and, desc, eq, sql } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import { getDatabase } from "./db";
import { heroComments } from "./hero-comment-schema.mts";

const commentsPageSize = 20;

export async function getHeroComments(hero: number, beforeId?: number) {
  const db = getDatabase();
  const cursor = alias(heroComments, "comment_cursor");
  const cursorPosition = beforeId === undefined ? undefined : db.select({ createdAt: cursor.createdAt, id: cursor.id })
    .from(cursor)
    .where(and(eq(cursor.id, beforeId), eq(cursor.hero, hero), eq(cursor.approved, true)));
  const rows = await db.select({
    id: heroComments.id,
    body: heroComments.body,
    createdAt: heroComments.createdAt,
  }).from(heroComments)
    .where(and(
      eq(heroComments.hero, hero),
      eq(heroComments.approved, true),
      cursorPosition && sql`(${heroComments.createdAt}, ${heroComments.id}) < ${cursorPosition}`,
    ))
    .orderBy(desc(heroComments.createdAt), desc(heroComments.id))
    .limit(commentsPageSize + 1);

  return {
    records: rows.slice(0, commentsPageSize).map(({ createdAt, ...comment }) => ({
      ...comment,
      dateTime: createdAt.toISOString(),
    })),
    hasMore: rows.length > commentsPageSize,
  };
}

// Cache the initial public page; moderation actions invalidate its route.
export async function getCachedHeroComments(hero: number) {
  "use cache";

  cacheLife("max");
  return getHeroComments(hero);
}

export type HeroCommentBatch = Awaited<ReturnType<typeof getHeroComments>>;
