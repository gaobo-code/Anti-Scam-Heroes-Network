"use server";

import { getDatabase } from "@/lib/db";
import { allowPublicSubmission, commentRateLimitMessage } from "@/lib/public-submission-rate-limit";
import { getProposalComments } from "@/lib/sentencing-proposal-comments";
import { sentencingProposalComments } from "@/lib/sentencing-proposal-schema.mts";
import { findSentencingProposal, getCommentLength, maxProposalCommentLength, minCommentLength } from "@/lib/sentencing-proposals";

export async function loadOlderComments(proposalId: string, beforeId: number) {
  const proposal = findSentencingProposal(proposalId);
  if (!proposal ||
      !Number.isInteger(beforeId) || beforeId < 1 || beforeId > 2_147_483_647) {
    return { records: [], hasMore: false };
  }

  return getProposalComments(Number(proposal.id), beforeId);
}

export async function postComment(proposalId: string, formData: FormData) {
  try {
    if (!await allowPublicSubmission("sentencing-proposal-comment")) return commentRateLimitMessage;

    const proposal = findSentencingProposal(proposalId);
    if (!proposal) return "该评论主题不存在。";
    const value = formData.get("body");
    const body = typeof value === "string" ? value.trim() : "";
    const length = getCommentLength(body);
    if (length < minCommentLength || length > maxProposalCommentLength || body.includes("\0")) {
      return `请填写 ${minCommentLength} 至 ${maxProposalCommentLength} 字的评论。`;
    }

    await getDatabase().insert(sentencingProposalComments).values({ proposalId: Number(proposal.id), body, approved: null });
  } catch (error) {
    console.error("Failed to post a sentencing proposal comment", error);
    return "评论发布失败，请重试。";
  }

  return "";
}
