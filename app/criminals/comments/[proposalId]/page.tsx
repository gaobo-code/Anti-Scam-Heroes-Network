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
      <header className={`
        proposal-summary [--proposal-inset:clamp(18px,_3.1vw,_36px)] [--proposal-divider:#bda0a333]
        [background:linear-gradient(106deg,#31242e,#24202a_60%,#1e1e27)] [border:1px_solid_#563f4a] rounded-[18px]
        min-w-0 grid relative overflow-hidden [box-shadow:0_12px_30px_#09090c40] [&::before]:[content:""]
        [&::before]:[background:linear-gradient(#ffc3a0,#b67783)] [&::before]:w-[3px] [&::before]:absolute
        [&::before]:[inset:0_auto_0_0] [&_h1]:text-[var(--case-accent)] [&_h1]:tracking-[.12em] [&_h1]:items-center
        [&_h1]:gap-2.5 max-[767.001px]:[&_h1]:text-[.8125rem] [&_h1]:text-[.875rem] [&_h1]:font-[650]
        [&_h1]:leading-[1.4] [&_h1]:flex [&_h1::after]:[content:""] [&_h1::after]:bg-[#c58c85] [&_h1::after]:w-7
        [&_h1::after]:h-[1px] md:[&:has(>_.proposal-summary-support)]:grid-cols-[minmax(0,1fr)_minmax(260px,29%)]
      `}>
        <div className={`
          proposal-summary-copy min-w-0 py-[clamp(20px,_3vw,_32px)] px-[var(--proposal-inset)]
          max-[767.001px]:py-[clamp(17px,2.6vw,20px)]
        `}>
          <h1>判决主张</h1>
          <div className={`
            proposal-summary-statements text-pretty [overflow-wrap:anywhere] max-[767.001px]:mt-2.5 mt-3
            max-[767.001px]:text-[clamp(1.425rem,3vw,1.5rem)] text-[clamp(1.55rem,3.1vw,2.55rem)] font-[750] leading-[1.28]
            [&_p_+_p]:text-[#ddcbd1] [&_p_+_p]:mt-2 max-[767.001px]:[&_p_+_p]:text-[.9rem]
            [&_p_+_p]:text-[clamp(.95rem,1.5vw,1.12rem)] [&_p_+_p]:font-medium [&_p_+_p]:leading-[1.5]
          `}>
            {proposal.statements.map((statement) => <p key={statement}>{statement}</p>)}
          </div>
        </div>
        <div className={`
          proposal-summary-support max-[767.001px]:[--proposal-support-count-size:1.5rem]
          [--proposal-support-count-size:clamp(1.65rem,_2.6vw,_2.2rem)] min-w-0 mx-[var(--proposal-inset)]
          max-md:[border-block-start:1px_solid_var(--proposal-divider)] [border-block-start:0] content-center
          max-[767.001px]:[padding-block:11px_13px] [padding-block:13px_16px] grid md:py-0 md:px-[var(--proposal-inset)]
          md:[border-inline-start:1px_solid_var(--proposal-divider)] md:my-[21px] md:mx-0
        `}>
          <ProposalSupport proposalId={proposal.id} name={proposal.name} loadingIndicator={<span className={`
            proposal-support-loading-icon [aspect-ratio:1]
            [border:2px_solid_color-mix(in_srgb,_currentColor_34%,_transparent)] [border-top-color:currentColor]
            rounded-full w-4 [.proposal-summary-support-loading_&]:[border-color:#ffbe9f40]
            [.proposal-summary-support-loading_&]:[border-top-color:var(--case-accent)]
            [.proposal-summary-support-loading_&]:w-6 [.proposal-comments-load-more_&]:[border-color:#ffbe9f40]
            [.proposal-comments-load-more_&]:[border-top-color:var(--case-accent)] [.proposal-comments-load-more_&]:w-6
            [.proposal-comments-load-more_&]:block motion-safe:[animation:.8s_linear_infinite_loading-orbit-spin]
          `} aria-hidden="true" />} />
        </div>
      </header>
      <div className={`proposal-comments-thread gap-y-3 min-w-0 grid`} id="comments">
        <p className={`
          proposal-comments-approval-note text-[var(--case-muted)] items-baseline gap-1.5 text-[.8125rem] leading-[1.4]
          flex [&_span]:text-[var(--case-accent)] [&_span]:flex-none
        `}>
          <span aria-hidden="true">ⓘ</span>
          评论经过审批后才显示
        </p>
        <CommentThread proposalId={proposal.id} />
      </div>
    </CommentsLayout>
  );
}
