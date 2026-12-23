import type { Viewport } from "next";
import { notFound, permanentRedirect, unstable_rethrow } from "next/navigation";
import { connection } from "next/server";
import { getCachedProposalSupportCounts } from "@/lib/sentencing-proposal-counts";
import { defaultSupportCount, findSentencingProposal, proposalAnchorId, proposalCommentsPath, proposalList } from "@/lib/sentencing-proposals";
import { proposalCommentsMetadata } from "../../../seo";
import SupportButton from "../../support-button";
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

export default async function CommentsPage(props: CommentsPageProps) {
  await connection();

  return (
    <ProposalComments {...props} />
  );
}
async function ProposalComments({ params }: CommentsPageProps) {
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
          <ProposalSupport proposalId={proposal.id} name={proposal.name} />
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

async function ProposalSupport({ proposalId, name }: { proposalId: string; name: string }) {
  let count: number;
  try {
    count = (await getCachedProposalSupportCounts()).get(proposalId) ?? defaultSupportCount;
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof Error && error.name === "AbortError") throw error;
    console.error("Failed to load sentencing proposal support counts", error);
    return <p role="alert">支持人数暂时无法加载。</p>;
  }

  return (
    <SupportButton
      caseId={proposalId}
      caseLabel={name}
      initialCount={count}
      loadingIndicator={<span className="proposal-support-loading-icon" aria-hidden="true" />}
    />
  );
}
