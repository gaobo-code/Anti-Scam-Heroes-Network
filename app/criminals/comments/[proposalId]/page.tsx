import type { Viewport } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { findSentencingProposal, proposalAnchorId, proposalCommentsPath, proposalList } from "@/lib/sentencing-proposals";
import { proposalCommentsMetadata } from "../../../seo";
import ProposalSupport from "../../proposal-support";
import CommentThread from "./comment-thread";
import { CommentsLayout } from "./comments-layout";

type CommentsPageProps = {
  params: Promise<{ proposalId: string }>;
};

export const viewport: Viewport = { interactiveWidget: "resizes-content" };

export function generateStaticParams() {
  return proposalList.map(({ id }) => ({ proposalId: id }));
}

export async function generateMetadata({ params }: CommentsPageProps) {
  const { proposalId } = await params;
  const proposal = findSentencingProposal(proposalId);
  if (!proposal) notFound();

  return proposalCommentsMetadata(proposal);
}

export default async function CommentsPage({ params }: CommentsPageProps) {
  const { proposalId } = await params;
  const proposal = findSentencingProposal(proposalId);
  if (!proposal) notFound();
  if (proposal.id !== proposalId) permanentRedirect(proposalCommentsPath(proposal.id));

  return (
    <CommentsLayout backHref={`/criminals#${proposalAnchorId(proposal.legacyId)}`}>
      <header className="proposal-summary">
        <div className="proposal-summary-copy">
          <h1>判决主张</h1>
          <div className="proposal-summary-statements">
            {proposal.statements.map((statement) => <p key={statement}>{statement}</p>)}
          </div>
        </div>
        <div className="proposal-summary-support">
          <ProposalSupport proposalId={proposal.id} name={proposal.name} loadingIndicator={<span className="proposal-support-loading-icon" aria-hidden="true" />} />
        </div>
      </header>
      <div className="proposal-comments-thread" id="comments">
        <p className="proposal-comments-approval-note">
          <span aria-hidden="true">ⓘ</span>
          评论经过审批后才显示
        </p>
        <CommentThread proposalId={proposal.id} />
      </div>
    </CommentsLayout>
  );
}
