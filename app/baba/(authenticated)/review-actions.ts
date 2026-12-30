"use server";

import { and, eq, isNull } from "drizzle-orm";
import { revalidatePath, updateTag } from "next/cache";
import { requireAdmin } from "@/lib/admin-session";
import { getDatabase } from "@/lib/db";
import { heroComments } from "@/lib/hero-comment-schema.mts";
import { memorialHistory } from "@/lib/memorial-schema.mts";
import { saveMemorialOffering } from "@/lib/save-memorial-offering";
import { proposalCommentsCacheTag } from "@/lib/sentencing-proposal-comments";
import { sentencingProposalComments } from "@/lib/sentencing-proposal-schema.mts";
import {
  findSentencingProposal, getCommentLength, huijianCommentTopic,
  maxCommentLength, maxProposalCommentLength, minCommentLength, proposalCommentsPath,
} from "@/lib/sentencing-proposals";

const reviewTables = {
  memorial: memorialHistory,
  proposal: sentencingProposalComments,
  hero: heroComments,
};

export type ReviewSource = keyof typeof reviewTables;

export async function addApprovedContent(formData: FormData): Promise<string | null> {
  await requireAdmin();

  const source = formData.get("source");
  if (source === "memorial") {
    const error = await saveMemorialOffering(formData.get("flower"), formData.get("body"), true);
    if (error) return error;

    revalidatePath("/heroes/huijian/memorial/history");
    return null;
  }

  if (source !== "hero" && source !== "proposal") return "请选择数据类型。";
  const topic = source === "hero" ? huijianCommentTopic : findSentencingProposal(formData.get("proposalId"));
  if (!topic) return "请选择判刑主张。";

  const value = formData.get("body");
  const body = typeof value === "string" ? value.trim() : "";
  const length = getCommentLength(body);
  const maxLength = "hero" in topic ? maxCommentLength : maxProposalCommentLength;
  if (length < minCommentLength || length > maxLength || body.includes("\0")) {
    return `请填写 ${minCommentLength} 至 ${maxLength} 字的评论。`;
  }

  try {
    const db = getDatabase();
    if ("hero" in topic) {
      await db.insert(heroComments).values({ hero: topic.hero, body, approved: true });
    } else {
      await db.insert(sentencingProposalComments).values({ proposalId: Number(topic.id), body, approved: true });
    }
  } catch (error) {
    console.error("Failed to add an approved comment", error);
    return "评论添加失败，请重试。";
  }

  if ("hero" in topic) {
    revalidatePath(topic.path);
  } else {
    updateTag(proposalCommentsCacheTag);
    revalidatePath("/criminals");
    revalidatePath(proposalCommentsPath(topic.id));
  }
  return null;
}

export async function reviewContent(
  source: ReviewSource,
  id: number,
  _previous: string | null,
  formData: FormData,
): Promise<string | null> {
  await requireAdmin();

  const decision = formData.get("decision");
  if (!Object.hasOwn(reviewTables, source) ||
      !Number.isInteger(id) || id < 1 || id > 2_147_483_647 ||
      (decision !== "approve" && decision !== "reject")) {
    return "无效的审核请求。";
  }

  const table = reviewTables[source];
  const approved = decision === "approve";
  let updated;
  try {
    [updated] = await getDatabase().update(table).set({ approved })
      .where(and(eq(table.id, id), isNull(table.approved)))
      .returning({
        id: table.id,
        ...(source === "proposal" && { proposalId: sentencingProposalComments.proposalId }),
      });
  } catch (error) {
    console.error("Failed to review content", error);
    return "审核失败，请重试。";
  }

  revalidatePath("/baba");
  if (!updated || !approved) return null;

  if (source === "memorial") {
    revalidatePath("/heroes/huijian/memorial/history");
  } else if (source === "hero") {
    revalidatePath(huijianCommentTopic.path);
  } else if (updated.proposalId !== undefined) {
    updateTag(proposalCommentsCacheTag);
    revalidatePath("/criminals");
    revalidatePath(proposalCommentsPath(String(updated.proposalId)));
  }

  return null;
}
