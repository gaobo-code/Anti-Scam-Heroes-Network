import { useActionState, useRef, useState } from "react";
import { getCommentLength, maxProposalCommentLength, minCommentLength } from "@/lib/sentencing-proposals";
import { postComment } from "./actions";

export default function CommentForm({ proposalId, onCommentPosted }: { proposalId: string; onCommentPosted: (body: string) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [body, setBody] = useState("");
  const [bodyBeforeComposition, setBodyBeforeComposition] = useState<string | null>(null);
  const composing = bodyBeforeComposition !== null;
  const length = getCommentLength(bodyBeforeComposition ?? body);
  const [error, action, pending] = useActionState(async (_previousError: string, formData: FormData) => {
    const result = await postComment(proposalId, formData);
    if (result) return result;

    onCommentPosted(String(formData.get("body")).trim());
    dialog.current?.close();
    setBody("");
    return "";
  }, "");

  return (
    <>
      <button className="criminals-comment-button" type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        发表评论
      </button>
      <dialog
        className="proposal-comment-dialog"
        ref={dialog}
        aria-labelledby="comment-dialog-title"
        onCancel={(event) => { if (pending) event.preventDefault(); }}
      >
        <form className="proposal-comment-form" action={action}>
          <header className="proposal-comment-dialog-header">
            <h2 id="comment-dialog-title">发表评论</h2>
          </header>
          <div className="proposal-comment-field">
            <span className="sr-only" id="comment-length-guide">{minCommentLength}–{maxProposalCommentLength} 字</span>
            <textarea
              name="body"
              rows={6}
              required
              value={body}
              onCompositionStart={() => setBodyBeforeComposition(body)}
              onCompositionEnd={(event) => {
                const value = event.currentTarget.value;
                setBody(getCommentLength(value) <= maxProposalCommentLength ? value : bodyBeforeComposition ?? body);
                setBodyBeforeComposition(null);
              }}
              onChange={(event) => {
                const value = event.target.value;
                if (composing || getCommentLength(value) <= maxProposalCommentLength) {
                  setBody(value);
                }
              }}
              aria-label="评论"
              aria-describedby={error ? "comment-length-guide comment-error" : "comment-length-guide"}
              readOnly={pending}
            />
            {error && <p id="comment-error" role="alert">{error}</p>}
          </div>
          <div className="proposal-comment-dialog-footer">
            <span className={`proposal-comment-length${length >= maxProposalCommentLength ? " proposal-comment-length-over" : ""}`} aria-hidden="true">
              {length}/{maxProposalCommentLength}
            </span>
            <div className="proposal-comment-actions">
              <button className="criminals-comment-button" type="button" disabled={pending} onClick={() => dialog.current?.close()}>
                取消
              </button>
              <button className="criminals-comment-button" type="submit" disabled={pending || composing || length < minCommentLength || length > maxProposalCommentLength}>
                {pending ? "发布中…" : "发布评论"}
              </button>
            </div>
          </div>
        </form>
      </dialog>
    </>
  );
}
