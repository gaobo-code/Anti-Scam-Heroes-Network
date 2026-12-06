import type { Viewport } from "next";
import { notFound, permanentRedirect, unstable_rethrow } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { getProposalComments, type ProposalCommentBatch } from "@/lib/sentencing-proposal-comments";
import { getCachedProposalSupportCounts } from "@/lib/sentencing-proposal-counts";
import { defaultSupportCount, findSentencingProposal, proposalAnchorId, proposalCommentsPath, proposalList } from "@/lib/sentencing-proposals";
import { proposalCommentsMetadata } from "../../../seo";
import SupportButton from "../../support-button";
import CommentForm from "./comment-form";
import CommentList from "./comment-list";
import CommentLoading from "./comment-loading";
import { CommentsLayout, CommentsLoadingPage } from "./comments-layout";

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

export default function CommentsPage(props: CommentsPageProps) {
  return (
    <Suspense fallback={<CommentsLoadingPage />}>
      <ProposalComments {...props} />
    </Suspense>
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
          <Suspense fallback={
            <div className="proposal-summary-support-loading" role="status">
              <span className="sr-only">正在加载支持人数</span>
              <span className="proposal-support-loading-icon" aria-hidden="true" />
            </div>
          }>
            <ProposalSupport proposalId={proposal.id} name={proposal.name} />
          </Suspense>
        </div>
      </header>
      <div className="proposal-comments-thread" id="comments">
        <p className="proposal-comments-approval-note">
          <span aria-hidden="true">ⓘ</span>
          评论经过审批后才显示
        </p>
        <Suspense fallback={<CommentLoading />}>
          <CommentThread proposalId={proposal.id} />
        </Suspense>
      </div>
    </CommentsLayout>
  );
}

async function ProposalSupport({ proposalId, name }: { proposalId: string; name: string }) {
  await connection();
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

async function CommentThread({ proposalId }: { proposalId: string }) {
  await connection();
  let comments: ProposalCommentBatch;
  try {
    comments = await getProposalComments(Number(proposalId));
  } catch (error) {
    console.error("Failed to load sentencing proposal comments", error);
    return <p className="proposal-comments-panel" role="alert">评论暂时无法加载，请稍后重试。</p>;
  }

  return (
    <section className="proposal-comments-panel" aria-labelledby="comments-title">
      <div className="proposal-comments-heading">
        <h2 id="comments-title">全部评论</h2>
        <CommentForm key={proposalId} proposalId={proposalId} />
      </div>
      {comments.records.length > 0 ? (
        <CommentList key={`${proposalId}:${comments.records.map(({ id }) => id).join(",")}`} proposalId={proposalId} initial={comments} />
      ) : (
        <div className="proposal-comments-empty" role="status">
          <span className="proposal-comments-empty-icon" aria-hidden="true" />
          <p>还没有评论</p>
        </div>
      )}
    </section>
  );
}
