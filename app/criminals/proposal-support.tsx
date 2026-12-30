import { unstable_rethrow } from "next/navigation";
import type { ReactNode } from "react";
import { getCachedProposalSupportCounts } from "@/lib/sentencing-proposal-counts";
import { defaultSupportCount } from "@/lib/sentencing-proposals";
import SupportButton from "./support-button";

type ProposalSupportProps = {
  proposalId: string;
  name: string;
  loadingIndicator?: ReactNode;
};

export default async function ProposalSupport({ proposalId, name, loadingIndicator }: ProposalSupportProps) {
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
      loadingIndicator={loadingIndicator}
    />
  );
}
