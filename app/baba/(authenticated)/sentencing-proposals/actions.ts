"use server";

import { sql } from "drizzle-orm";
import { revalidatePath, updateTag } from "next/cache";
import { requireAdmin } from "@/lib/admin-session";
import { getDatabase } from "@/lib/db";
import { proposalSupportCacheTag } from "@/lib/sentencing-proposal-counts";
import { sentencingProposalSupport } from "@/lib/sentencing-proposal-schema.mts";
import { maxSupportCount, proposalList } from "@/lib/sentencing-proposals";

export async function saveProposalSupportCounts(form: FormData): Promise<string | null> {
  await requireAdmin();

  const rows = [];
  for (const { id, legacyId, name } of proposalList) {
    const count = form.get(id) ?? form.get(legacyId);
    if (typeof count !== "string" || !/^\d+$/.test(count) || Number(count) > maxSupportCount) {
      return `请为「${name}」输入 0 至 ${maxSupportCount} 之间的整数。`;
    }
    rows.push({ proposalId: legacyId, supportCount: Number(count) });
  }

  try {
    await getDatabase().insert(sentencingProposalSupport).values(rows).onConflictDoUpdate({
      target: sentencingProposalSupport.proposalId,
      set: { supportCount: sql`excluded.support_count` },
    });
  } catch (error) {
    console.error("Failed to save sentencing proposal support counts", error);
    return "保存失败，请重试。";
  }

  updateTag(proposalSupportCacheTag);
  revalidatePath("/criminals");
  revalidatePath("/baba/sentencing-proposals");
  return null;
}
