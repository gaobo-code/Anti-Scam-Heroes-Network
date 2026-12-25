"use server";

import { getDatabase } from "@/lib/db";
import { getHeroComments } from "@/lib/hero-comments";
import { heroComments } from "@/lib/hero-comment-schema.mts";
import { allowPublicSubmission, commentRateLimitMessage } from "@/lib/public-submission-rate-limit";
import { getCommentLength, huijianCommentTopic, maxCommentLength, minCommentLength } from "@/lib/sentencing-proposals";

export async function loadOlderComments(hero: number, beforeId: number) {
  if (hero !== huijianCommentTopic.hero ||
      !Number.isInteger(beforeId) || beforeId < 1 || beforeId > 2_147_483_647) {
    return { records: [], hasMore: false };
  }

  return getHeroComments(huijianCommentTopic.hero, beforeId);
}

export async function postComment(hero: number, formData: FormData) {
  try {
    if (!await allowPublicSubmission("huijian-comment")) return commentRateLimitMessage;

    if (hero !== huijianCommentTopic.hero) return "该评论主题不存在。";
    const value = formData.get("body");
    const body = typeof value === "string" ? value.trim() : "";
    const length = getCommentLength(body);
    if (length < minCommentLength || length > maxCommentLength || body.includes("\0")) {
      return `请填写 ${minCommentLength} 至 ${maxCommentLength} 字的评论。`;
    }

    await getDatabase().insert(heroComments).values({ hero: huijianCommentTopic.hero, body, approved: null });
  } catch (error) {
    console.error("Failed to post a Huijian comment", error);
    return "评论发布失败，请重试。";
  }

  return "";
}
