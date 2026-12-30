import { getCachedProposalComments, type ProposalCommentBatch } from "@/lib/sentencing-proposal-comments";
import CommentList from "./comment-list";

export default async function CommentThread({ proposalId }: { proposalId: string }) {
  let comments: ProposalCommentBatch;
  try {
    comments = await getCachedProposalComments(Number(proposalId));
  } catch (error) {
    console.error("Failed to load comments", error);
    return <p className="proposal-comments-panel" role="alert">评论暂时无法加载，请稍后重试。</p>;
  }

  return <CommentList key={`${proposalId}:${comments.records.map(({ id }) => id).join(",")}`} proposalId={proposalId} initial={comments} />;
}
