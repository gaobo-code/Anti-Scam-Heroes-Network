import { getCachedProposalComments, type ProposalCommentBatch } from "@/lib/sentencing-proposal-comments";
import CommentList from "./comment-list";

export default async function CommentThread({ proposalId }: { proposalId: string }) {
  let comments: ProposalCommentBatch;
  try {
    comments = await getCachedProposalComments(Number(proposalId));
  } catch (error) {
    console.error("Failed to load comments", error);
    return <p className={`
      proposal-comments-panel [border:1px_solid_var(--case-line)]
      [background:linear-gradient(106deg,#2a222c,#24202a_60%,#1e1e27)] [--case-line:#473844] rounded-[16px] gap-3
      min-w-0 p-[clamp(16px,4vw,28px)] grid
    `} role="alert">评论暂时无法加载，请稍后重试。</p>;
  }

  return <CommentList key={`${proposalId}:${comments.records.map(({ id }) => id).join(",")}`} proposalId={proposalId} initial={comments} />;
}
