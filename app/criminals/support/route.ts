import { sql } from "drizzle-orm";
import { revalidateTag } from "next/cache";
import { getDatabase } from "@/lib/db";
import { proposalSupportCacheTag } from "@/lib/sentencing-proposal-counts";
import { sentencingProposalSupport } from "@/lib/sentencing-proposal-schema.mts";
import { defaultSupportCount, findSentencingProposal, maxSupportCount } from "@/lib/sentencing-proposals";

export async function POST(request: Request) {
  const vote = await request.json().catch(() => null);
  const proposal = findSentencingProposal(vote?.caseId);
  if (!proposal || typeof vote.supported !== "boolean") {
    return new Response(null, { status: 400 });
  }

  const delta = vote.supported ? 1 : -1;
  const { proposalId, supportCount } = sentencingProposalSupport;
  try {
    const [updated] = await getDatabase().insert(sentencingProposalSupport)
      .values({ proposalId: proposal.legacyId, supportCount: Math.max(0, defaultSupportCount + delta) })
      .onConflictDoUpdate({
        target: proposalId,
        set: { supportCount: sql`greatest(0, least(${maxSupportCount}, ${supportCount}::bigint + ${delta}))` },
      })
      .returning({ count: supportCount });
    revalidateTag(proposalSupportCacheTag, { expire: 0 });
    return Response.json(updated);
  } catch (error) {
    console.error("Failed to sync sentencing proposal support", error);
    return new Response(null, { status: 503 });
  }
}
