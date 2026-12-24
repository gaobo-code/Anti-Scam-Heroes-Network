"use client";

import { useActionState } from "react";
import { reviewContent, type ReviewSource } from "./review-actions";

export default function ReviewForm({ source, id }: { source: ReviewSource; id: number }) {
  const [error, action, pending] = useActionState(reviewContent.bind(null, source, id), null);

  return (
    <form className="admin-review-form" action={action} aria-busy={pending}>
      <div className="admin-review-buttons">
        <button type="submit" name="decision" value="approve" disabled={pending}>批准</button>
        <button type="submit" name="decision" value="reject" disabled={pending}>拒绝</button>
      </div>
      {error && !pending && <p className="admin-error" role="alert">{error}</p>}
    </form>
  );
}
