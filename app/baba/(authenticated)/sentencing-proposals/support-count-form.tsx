"use client";

import { useActionState, useState } from "react";
import { maxSupportCount, proposalList } from "@/lib/sentencing-proposals";
import { useAdminToast } from "../admin-toast";
import { saveProposalSupportCounts } from "./actions";

export default function SupportCountForm({ initialCounts }: { initialCounts: Record<string, number> }) {
  const showToast = useAdminToast();
  const [error, action, pending] = useActionState(async (_previous: string | null, form: FormData) => {
    const error = await saveProposalSupportCounts(form);
    if (error === null) showToast("保存成功");
    return error;
  }, null);
  const [counts, setCounts] = useState<Record<string, string>>(
    () => Object.fromEntries(proposalList.map(({ id }) => [id, String(initialCounts[id])])),
  );

  return (
    <form className="admin-form admin-support-form" action={action}>
      {proposalList.map(({ id, name }) => (
        <label key={id}>
          {name}
          <input
            name={id}
            type="number"
            inputMode="numeric"
            min={0}
            max={maxSupportCount}
            step={1}
            required
            readOnly={pending}
            value={counts[id]}
            onChange={(event) => setCounts({ ...counts, [id]: event.target.value })}
          />
        </label>
      ))}
      <button className="admin-submit" type="submit" disabled={pending}>
        {pending ? "正在保存…" : "保存支持人数"}
      </button>
      {error && !pending && <p className="admin-error" role="alert">{error}</p>}
    </form>
  );
}
