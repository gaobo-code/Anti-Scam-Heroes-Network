import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { getDatabase } from "./db";
import { sentencingProposalSupport } from "./sentencing-proposal-schema.mts";

export const proposalSupportCacheTag = "sentencing-proposal-support";

export async function getProposalSupportCounts() {
  const rows = await getDatabase().select().from(sentencingProposalSupport);
  return new Map(rows.map(({ proposalId, supportCount }) => [proposalId, supportCount]));
}

export async function getCachedProposalSupportCounts() {
  "use cache";

  cacheLife({ stale: 0, revalidate: 60, expire: 300 });
  cacheTag(proposalSupportCacheTag);
  return getProposalSupportCounts();
}
