import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { and, count, desc, eq, sql } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import { getDatabase } from "./db";
import { sentencingProposalComments } from "./sentencing-proposal-schema.mts";

const commentsPageSize = 20;
export const proposalCommentsCacheTag = "sentencing-proposal-comments";

export async function getProposalCommentCounts() {
  "use cache";

  cacheLife("max");
  cacheTag(proposalCommentsCacheTag);
  const rows = await getDatabase().select({
    proposalId: sentencingProposalComments.proposalId,
    total: count(),
  }).from(sentencingProposalComments)
    .where(eq(sentencingProposalComments.approved, true))
    .groupBy(sentencingProposalComments.proposalId);
  return new Map(rows.map(({ proposalId, total }) => [String(proposalId), total]));
}

export async function getProposalComments(proposalId: number, beforeId?: number) {
  const db = getDatabase();
  const cursor = alias(sentencingProposalComments, "comment_cursor");
  const cursorPosition = beforeId === undefined ? undefined : db.select({ createdAt: cursor.createdAt, id: cursor.id })
    .from(cursor)
    .where(and(eq(cursor.id, beforeId), eq(cursor.proposalId, proposalId), eq(cursor.approved, true)));
  const rows = await db.select({
    id: sentencingProposalComments.id,
    body: sentencingProposalComments.body,
    createdAt: sentencingProposalComments.createdAt,
  }).from(sentencingProposalComments)
    .where(and(
      eq(sentencingProposalComments.proposalId, proposalId),
      eq(sentencingProposalComments.approved, true),
      cursorPosition && sql`(${sentencingProposalComments.createdAt}, ${sentencingProposalComments.id}) < ${cursorPosition}`,
    ))
    .orderBy(desc(sentencingProposalComments.createdAt), desc(sentencingProposalComments.id))
    .limit(commentsPageSize + 1);

  return {
    records: rows.slice(0, commentsPageSize).map(({ createdAt, ...comment }) => ({
      ...comment,
      dateTime: createdAt.toISOString(),
    })),
    hasMore: rows.length > commentsPageSize,
  };
}

// Cache the initial public page; moderation actions invalidate the comments tag.
export async function getCachedProposalComments(proposalId: number) {
  "use cache";

  cacheLife("max");
  cacheTag(proposalCommentsCacheTag);
  return getProposalComments(proposalId);
}

export type ProposalCommentBatch = Awaited<ReturnType<typeof getProposalComments>>;
