"use server";

import { sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin-session";
import { getDatabase } from "@/lib/db";
import { heroComments } from "@/lib/hero-comment-schema.mts";
import { sentencingProposalComments } from "@/lib/sentencing-proposal-schema.mts";
import { findCommentTopic, findSentencingProposal, getCommentLength, huijianCommentTopic, maxCommentLength, maxProposalCommentLength, minCommentLength, proposalCommentsPath } from "@/lib/sentencing-proposals";

export async function addApprovedComment(form: FormData): Promise<string | null> {
  await requireAdmin();
  const proposal = findCommentTopic(form.get("proposalId"));
  if (!proposal) return "请选择评论主题。";

  const value = form.get("body");
  const body = typeof value === "string" ? value.trim() : "";
  const length = getCommentLength(body);
  const maxLength = proposal.id === huijianCommentTopic.id ? maxCommentLength : maxProposalCommentLength;
  if (length < minCommentLength || length > maxLength || body.includes("\0")) {
    return `请填写 ${minCommentLength} 至 ${maxLength} 字的评论。`;
  }

  try {
    const db = getDatabase();
    if (proposal.id === huijianCommentTopic.id) {
      await db.insert(heroComments).values({ hero: huijianCommentTopic.hero, body, approved: true });
    } else {
      await db.insert(sentencingProposalComments).values({ proposalId: Number(proposal.id), body, approved: true });
    }
  } catch (error) {
    console.error("Failed to add an approved comment", error);
    return "评论添加失败，请重试。";
  }

  if (proposal.id !== huijianCommentTopic.id) revalidatePath("/criminals");
  revalidatePath(proposal.path);
  return null;
}

export async function approveComment(source: "hero" | "proposal", commentId: number): Promise<string | null> {
  await requireAdmin();
  if ((source !== "hero" && source !== "proposal") ||
      !Number.isInteger(commentId) || commentId < 1 || commentId > 2_147_483_647) {
    return "无效的审核请求。";
  }

  const table = source === "hero" ? heroComments : sentencingProposalComments;
  const topicColumn = source === "hero" ? heroComments.hero : sentencingProposalComments.proposalId;
  let topicId: number | undefined;
  try {
    const { rows: [accepted] } = await getDatabase().execute<{ topic_id: number }>(sql`
      WITH accepted AS (
        UPDATE ${table}
        SET approved = TRUE
        WHERE id = ${commentId} AND approved IS NULL
        RETURNING ${topicColumn} AS topic_id, created_at
      ), rejected AS (
        UPDATE ${table}
        SET approved = FALSE
        FROM accepted
        WHERE approved IS NULL AND ${table.createdAt} < accepted.created_at
          ${source === "hero" ? sql`AND ${heroComments.hero} = accepted.topic_id` : sql.empty()}
      )
      SELECT topic_id FROM accepted
    `);
    topicId = accepted?.topic_id;
  } catch (error) {
    console.error("Failed to review comment", error);
    return "审核失败，请重试。";
  }

  revalidatePath("/baba/comment-review");
  if (source === "hero") {
    if (topicId === huijianCommentTopic.hero) revalidatePath(huijianCommentTopic.path);
  } else {
    const proposal = findSentencingProposal(topicId);
    if (proposal) {
      revalidatePath("/criminals");
      revalidatePath(proposalCommentsPath(proposal.id));
    }
  }
  return null;
}
