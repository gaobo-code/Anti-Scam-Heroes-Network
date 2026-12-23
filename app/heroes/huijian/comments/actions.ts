"use server";

import { revalidatePath } from "next/cache";
import { getDatabase } from "@/lib/db";
import { getProposalComments } from "@/lib/sentencing-proposal-comments";
import { sentencingProposalComments } from "@/lib/sentencing-proposal-schema.mts";
import { getCommentLength, huijianCommentTopic, maxCommentLength, minCommentLength } from "@/lib/sentencing-proposals";

export async function loadOlderComments(proposalId: string, beforeId: number) {
  if (proposalId !== huijianCommentTopic.id ||
      !Number.isInteger(beforeId) || beforeId < 1 || beforeId > 2_147_483_647) {
    return { records: [], hasMore: false };
  }

  return getProposalComments(Number(huijianCommentTopic.id), beforeId);
}

export async function postComment(proposalId: string, formData: FormData) {
  if (proposalId !== huijianCommentTopic.id) return "该评论主题不存在。";
  const value = formData.get("body");
  const body = typeof value === "string" ? value.trim() : "";
  const length = getCommentLength(body);
  if (length < minCommentLength || length > maxCommentLength || body.includes("\0")) {
    return `请填写 ${minCommentLength} 至 ${maxCommentLength} 字的评论。`;
  }

  try {
    await getDatabase().insert(sentencingProposalComments).values({ proposalId: Number(huijianCommentTopic.id), body, approved: null });
  } catch (error) {
    console.error("Failed to post a Huijian comment", error);
    return "评论发布失败，请重试。";
  }

  revalidatePath("/baba/comment-review");
  return "";
}
