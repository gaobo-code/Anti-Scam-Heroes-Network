"use server";

import { sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin-session";
import { getDatabase } from "@/lib/db";
import { sentencingProposalComments } from "@/lib/sentencing-proposal-schema.mts";
import { findSentencingProposal, getCommentLength, maxCommentLength, minCommentLength, proposalCommentsPath } from "@/lib/sentencing-proposals";

export async function addApprovedComment(form: FormData): Promise<string | null> {
  await requireAdmin();
  const proposal = findSentencingProposal(form.get("proposalId"));
  if (!proposal) return "请选择判刑主张。";

  const value = form.get("body");
  const body = typeof value === "string" ? value.trim() : "";
  const length = getCommentLength(body);
  if (length < minCommentLength || length > maxCommentLength || body.includes("\0")) {
    return `请填写 ${minCommentLength} 至 ${maxCommentLength} 字的评论。`;
  }

  try {
    await getDatabase().insert(sentencingProposalComments).values({
      proposalId: Number(proposal.id), body, approved: true,
    });
  } catch (error) {
    console.error("Failed to add an approved sentencing proposal comment", error);
    return "评论添加失败，请重试。";
  }

  revalidatePath("/criminals");
  revalidatePath(proposalCommentsPath(proposal.id));
  return null;
}

export async function approveComment(commentId: number): Promise<string | null> {
  await requireAdmin();
  if (!Number.isInteger(commentId) || commentId < 1 || commentId > 2_147_483_647) {
    return "无效的审核请求。";
  }

  let proposalId: string | undefined;
  try {
    const { rows: [accepted] } = await getDatabase().execute<{ proposal_id: number }>(sql`
      WITH accepted AS (
        UPDATE ${sentencingProposalComments}
        SET approved = TRUE
        WHERE id = ${commentId} AND approved IS NULL
        RETURNING proposal_id, created_at
      ), rejected AS (
        UPDATE ${sentencingProposalComments}
        SET approved = FALSE
        FROM accepted
        WHERE approved IS NULL AND ${sentencingProposalComments.createdAt} < accepted.created_at
      )
      SELECT proposal_id FROM accepted
    `);
    proposalId = findSentencingProposal(accepted?.proposal_id)?.id;
  } catch (error) {
    console.error("Failed to review sentencing proposal comment", error);
    return "审核失败，请重试。";
  }

  revalidatePath("/baba/comment-review");
  if (proposalId) {
    revalidatePath("/criminals");
    revalidatePath(proposalCommentsPath(proposalId));
  }
  return null;
}
