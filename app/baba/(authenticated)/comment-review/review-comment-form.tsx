"use client";

import { useActionState } from "react";
import { approveComment } from "./actions";

export default function ReviewCommentForm({ commentId }: { commentId: number }) {
  const [error, action, pending] = useActionState(approveComment.bind(null, commentId), null);

  return (
    <form className="admin-review-comment-form" action={action}>
      <button type="submit" disabled={pending}>批准</button>
      {error && !pending && <p className="admin-error" role="alert">{error}</p>}
    </form>
  );
}
