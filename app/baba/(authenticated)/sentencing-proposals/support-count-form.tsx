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
    <form className={`
      admin-form admin-support-form gap-[17px] max-w-105 grid [&_label]:gap-2 [&_label]:text-[.875rem]
      [&_label]:font-[650] [&_label]:grid [&_input]:bg-[#fafaff] [&_input]:[border:1px_solid_#cdd1e1]
      [&_input]:rounded-[10px] [&_input]:w-full [&_input]:min-h-12 [&_input]:py-[11px] [&_input]:px-[13px]
      [&_input]:text-[1rem] [&_input]:font-normal [&_input:focus]:[border-color:var(--admin-accent)]
      [&_input:focus]:bg-[#fff]
    `} action={action}>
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
      <button className={`
        admin-submit text-[#fff] [background:linear-gradient(110deg,#6249df,#4631c8)] rounded-[10px] min-h-12 mt-[3px]
        py-2.5 px-4 font-bold [box-shadow:0_5px_12px_#4c3ad233] [&:hover:not(:disabled)]:bg-[#4230bb]
        disabled:[cursor:wait] disabled:opacity-75
      `} type="submit" disabled={pending}>
        {pending ? "正在保存…" : "保存支持人数"}
      </button>
      {error && !pending && <p className={`admin-error text-[#a32422] bg-[#fff2f1] rounded-[8px] m-0 py-[9px] px-3 text-[.875rem] [.admin-review-form_&]:mt-2`} role="alert">{error}</p>}
    </form>
  );
}
