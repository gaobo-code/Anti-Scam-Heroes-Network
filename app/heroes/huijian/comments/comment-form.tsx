import { useActionState, useEffect, useLayoutEffect, useRef, useState } from "react";
import { getCommentLength, maxCommentLength, minCommentLength } from "@/lib/sentencing-proposals";
import { postComment } from "./actions";

export default function CommentForm({ proposalId, onCommentPosted }: { proposalId: string; onCommentPosted: (body: string) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pageVisit = useRef(0);
  const [body, setBody] = useState("");
  const [successNotice, setSuccessNotice] = useState(0);
  const [bodyBeforeComposition, setBodyBeforeComposition] = useState<string | null>(null);
  const composing = bodyBeforeComposition !== null;
  const length = getCommentLength(bodyBeforeComposition ?? body);
  const [error, action, pending] = useActionState(async (_previousError: string, formData: FormData) => {
    const submittedDuringVisit = pageVisit.current;
    const result = await postComment(proposalId, formData);
    if (result) return result;

    onCommentPosted(String(formData.get("body")).trim());
    dialog.current?.close();
    setBody("");
    if (pageVisit.current === submittedDuringVisit) {
      window.scrollTo({ top: 0, behavior: "instant" });
      setSuccessNotice((notice) => notice + 1);
    }
    return "";
  }, "");

  useLayoutEffect(() => {
    return () => {
      // Next.js preserves component state when its route is hidden.
      pageVisit.current += 1;
      setSuccessNotice(0);
    };
  }, []);

  useEffect(() => {
    if (successNotice === 0) return;
    const timer = window.setTimeout(() => setSuccessNotice(0), 4000);
    return () => window.clearTimeout(timer);
  }, [successNotice]);

  return (
    <>
      <button className="huijian-comment-button" type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        增加评论
      </button>
      <dialog
        className="huijian-comment-dialog"
        ref={dialog}
        aria-labelledby="comment-dialog-title"
        onCancel={(event) => { if (pending) event.preventDefault(); }}
      >
        <form className="huijian-comment-form" action={action}>
          <header className="huijian-comment-dialog-header">
            <h2 id="comment-dialog-title">增加评论</h2>
          </header>
          <div className="huijian-comment-field">
            <span className="sr-only" id="comment-length-guide">{minCommentLength}–{maxCommentLength} 字</span>
            <textarea
              name="body"
              rows={4}
              required
              value={body}
              onCompositionStart={() => setBodyBeforeComposition(body)}
              onCompositionEnd={(event) => {
                setBody(event.currentTarget.value);
                setBodyBeforeComposition(null);
              }}
              onChange={(event) => setBody(event.target.value)}
              aria-label="评论"
              aria-describedby={error ? "comment-length-guide comment-error" : "comment-length-guide"}
              readOnly={pending}
            />
            {error && <p id="comment-error" role="alert">{error}</p>}
          </div>
          <div className="huijian-comment-dialog-footer">
            <span className={`huijian-comment-length${length > maxCommentLength ? " huijian-comment-length-over" : ""}`} aria-hidden="true">
              {length}/{maxCommentLength}
            </span>
            <div className="huijian-comment-actions">
              <button className="huijian-comment-button" type="button" disabled={pending} onClick={() => dialog.current?.close()}>
                取消
              </button>
              <button className="huijian-comment-button" type="submit" disabled={pending || composing || length < minCommentLength || length > maxCommentLength}>
                {pending ? "发布中…" : "发布评论"}
              </button>
            </div>
          </div>
        </form>
      </dialog>
      <div className="huijian-comment-toast" role="status" aria-atomic="true">
        {successNotice > 0 && (
          <div className="huijian-comment-toast-message">
            <span aria-hidden="true">✓</span>
            评论审核后显示
          </div>
        )}
      </div>
    </>
  );
}
