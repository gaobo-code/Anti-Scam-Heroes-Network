import { requireAdmin } from "@/lib/admin-session";
import { getProposalSupportCounts } from "@/lib/sentencing-proposal-counts";
import { defaultSupportCount, proposalList } from "@/lib/sentencing-proposals";
import SupportCountForm from "./support-count-form";

export const instant = false;

export default async function SentencingProposalsPage() {
  await requireAdmin();
  const savedCounts = await getProposalSupportCounts();
  const initialCounts = Object.fromEntries(
    proposalList.map(({ id }) => [id, savedCounts.get(id) ?? defaultSupportCount]),
  );

  return (
    <section className="admin-support" aria-labelledby="admin-support-title">
      <h2 id="admin-support-title">判刑主张支持人数</h2>
      <SupportCountForm initialCounts={initialCounts} />
    </section>
  );
}
