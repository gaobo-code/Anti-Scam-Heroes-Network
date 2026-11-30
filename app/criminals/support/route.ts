import { sql } from "drizzle-orm";
import { revalidateTag } from "next/cache";
import { getDatabase } from "@/lib/db";
import { proposalSupportCacheTag } from "@/lib/sentencing-proposal-counts";
import { sentencingProposalSupport } from "@/lib/sentencing-proposal-schema.mts";
import { defaultSupportCount, maxSupportCount, proposalList } from "@/lib/sentencing-proposals";

export async function POST(request: Request) {
  const vote = await request.json().catch(() => null);
  if (
    !vote ||
    !proposalList.some(({ id }) => id === vote.caseId) ||
    typeof vote.supported !== "boolean"
  ) {
    return new Response(null, { status: 400 });
  }

  const { caseId, supported } = vote;
  const delta = supported ? 1 : -1;
  const { proposalId, supportCount } = sentencingProposalSupport;
  try {
    const [updated] = await getDatabase().insert(sentencingProposalSupport)
      .values({ proposalId: caseId, supportCount: Math.max(0, defaultSupportCount + delta) })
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
