"use client";

import { useActionState } from "react";
import { reviewContent, type ReviewSource } from "./review-actions";

export default function ReviewForm({ source, id }: { source: ReviewSource; id: number }) {
  const [error, action, pending] = useActionState(reviewContent.bind(null, source, id), null);

  return (
    <form className={`admin-review-form max-[720.001px]:[grid-area:auto/1] [grid-area:1/2/span_2] self-center max-[720.001px]:mt-1`} action={action} aria-busy={pending}>
      <div className={`
        admin-review-buttons gap-2 flex [&_button]:[border:1px_solid_var(--admin-border)] [&_button]:text-[#a52b36]
        [&_button]:cursor-pointer [&_button]:bg-[#fff] [&_button]:rounded-[8px] [&_button]:min-h-11 [&_button]:px-3.5
        [&_button]:font-semibold [&_button[value="approve"]]:text-[var(--admin-accent)]
        [&_button[value="approve"]]:bg-[#f1efff] [&_button[value="approve"]]:[border-color:#d7d0fe]
        [&_button:hover:not(:disabled)]:[border-color:currentColor] [&_button:disabled]:opacity-55
        [&_button:disabled]:cursor-default
      `}>
        <button type="submit" name="decision" value="approve" disabled={pending}>批准</button>
        <button type="submit" name="decision" value="reject" disabled={pending}>拒绝</button>
      </div>
      {error && !pending && <p className={`admin-error text-[#a32422] bg-[#fff2f1] rounded-[8px] m-0 py-[9px] px-3 text-[.875rem] [.admin-review-form_&]:mt-2`} role="alert">{error}</p>}
    </form>
  );
}
