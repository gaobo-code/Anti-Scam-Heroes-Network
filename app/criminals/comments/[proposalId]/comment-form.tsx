import { useActionState, useRef, useState } from "react";
import { textDialogClassName, textDialogTextareaClassName, useTextDialog } from "@/lib/use-text-dialog";
import { getCommentLength, maxProposalCommentLength, minCommentLength } from "@/lib/sentencing-proposals";
import { postComment } from "./actions";

export default function CommentForm({ proposalId, onCommentPosted }: { proposalId: string; onCommentPosted: (body: string) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const openDialog = useTextDialog(dialog);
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
      <button className={`
        criminals-comment-button [.proposal-comments-heading_>_&]:cursor-pointer
        [.proposal-comments-heading_>_&]:gap-[9px] [.proposal-comments-heading_>_&]:px-4
        [.proposal-comments-heading_>_&::before]:[content:""]
        [.proposal-comments-heading_>_&::before]:[background:linear-gradient(currentColor,currentColor)_50%/2px_12px_no-repeat,linear-gradient(currentColor,currentColor)_50%/12px_2px_no-repeat]
        [.proposal-comments-heading_>_&::before]:w-3.5 [.proposal-comments-heading_>_&::before]:h-3.5
        [.proposal-comments-heading_>_&::before]:block [.proposal-comment-actions_&]:rounded-[8px]
        [.proposal-comment-actions_&]:px-[15px] [.proposal-comment-form_&:disabled]:opacity-60
        [.proposal-comment-form_&:disabled]:cursor-default min-h-11 text-[var(--case-accent)] whitespace-nowrap
        bg-[#ffbe9f13] [border:1px_solid_#a2756a] rounded-full justify-center items-center gap-[7px] py-1 px-3
        text-[.875rem] font-[650] inline-flex [&:hover:not(:disabled)]:bg-[#ffbe9f26] [&_span]:tabular-nums
        [&_span]:text-center [&_span]:bg-[#ffbe9f26] [&_span]:rounded-full [&_span]:min-w-[1.65em] [&_span]:px-1
      `} type="button" aria-haspopup="dialog" onClick={openDialog}>
        发表评论
      </button>
      <dialog
        className={`
          ${textDialogClassName}
          proposal-comment-dialog [--proposal-dialog-gutter:clamp(16px,_5vw,_26px)] [scrollbar-width:none]
          [border:1px_solid_var(--case-line)] [background:var(--case-panel)] w-[min(520px,100%_-_32px)]
          max-h-[calc(100dvh_-_16px)] text-[var(--case-text)] rounded-[18px] inset-0
          [box-shadow:0_20px_56px_#121317bf] [&::backdrop]:bg-[#121317e6]
        `}
        ref={dialog}
        aria-labelledby="comment-dialog-title"
        tabIndex={-1}
        onCancel={(event) => { if (pending) event.preventDefault(); }}
      >
        <form className={`
          proposal-comment-form [&_textarea]:w-full [&_textarea]:resize-none
          max-767:[&_textarea]:[scrollbar-width:thin] [&_textarea]:[scrollbar-width:none]
          [&_textarea]:[overflow-wrap:anywhere] [&_textarea]:[background:var(--case-bg)]
          xl:[&_textarea]:h-[190px]
          [&_textarea]:text-[var(--case-text)] max-767:[&_textarea]:[scrollbar-color:#c48d7c_#352a30]
          [&_textarea]:[border:1px_solid_#75656c] [&_textarea]:rounded-[10px] xl:[&_textarea]:py-3 [&_textarea]:px-3.5
          [&_textarea]:leading-[1.65] [&_textarea]:overflow-y-auto min-w-0 grid max-xl:min-h-full max-xl:grid-rows-[auto_1fr_auto] [&_h2]:text-[1.3rem]
          [&_h2]:leading-[1.35] [&_textarea:focus-visible]:[border-color:var(--case-accent)]
          [&_textarea:focus-visible]:[outline:none] [&_textarea:focus-visible]:[box-shadow:0_0_0_2px_#ffbe9f26]
          [&_[role="alert"]]:text-[var(--case-accent)]
        `} action={action}>
          <header className={`
            proposal-comment-dialog-header pt-5 max-xl:py-2.5 compact-text-dialog:py-1.5 pr-[var(--proposal-dialog-gutter)] pb-4 pl-[var(--proposal-dialog-gutter)]
            [border-bottom:1px_solid_var(--case-line)]
          `}>
            <h2 id="comment-dialog-title">发表评论</h2>
          </header>
          <div className={`proposal-comment-field py-4.5 max-xl:content-center max-xl:py-2.5 compact-text-dialog:py-1.5 px-[var(--proposal-dialog-gutter)] gap-2 grid`}>
            <span className="sr-only" id="comment-length-guide">{minCommentLength}–{maxProposalCommentLength} 字</span>
            <textarea
              className={`${textDialogTextareaClassName} max-xl:[--text-dialog-input-height:160px] max-xl:py-2 compact-text-dialog:py-1.5`}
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
          <div className={`
            proposal-comment-dialog-footer pt-3 max-xl:py-2.5 compact-text-dialog:py-1.5 pr-[var(--proposal-dialog-gutter)] pb-4 pl-[var(--proposal-dialog-gutter)]
            [border-top:1px_solid_var(--case-line)] flex-wrap justify-between items-center gap-y-2.5 gap-x-4 flex
          `}>
            <span className={`proposal-comment-length text-[var(--case-muted)] tabular-nums text-[.8125rem] leading-[1.4] ${length >= maxProposalCommentLength ? " proposal-comment-length-over" : ""}`} aria-hidden="true">
              {length}/{maxProposalCommentLength}
            </span>
            <div className={`
              proposal-comment-actions flex-wrap justify-end gap-2 [margin-inline-start:auto] flex
              [&_button[type="button"]]:[border-color:var(--case-line)] [&_button[type="button"]]:text-[var(--case-text)]
              [&_button[type="button"]]:[background:0_0] [&_button[type="button"]:hover:not(:disabled)]:bg-[#ffbe9f13]
              [&_button[type="submit"]]:[border-color:var(--case-accent)]
              [&_button[type="submit"]]:[background:var(--case-accent)] [&_button[type="submit"]]:text-[var(--case-bg)]
              [&_button[type="submit"]:hover:not(:disabled)]:bg-[#ffd4bd]
              [&_button[type="submit"]:hover:not(:disabled)]:[border-color:#ffd4bd]
            `}>
              <button className={`
                criminals-comment-button [.proposal-comments-heading_>_&]:cursor-pointer
                [.proposal-comments-heading_>_&]:gap-[9px] [.proposal-comments-heading_>_&]:px-4
                [.proposal-comments-heading_>_&::before]:[content:""]
                [.proposal-comments-heading_>_&::before]:[background:linear-gradient(currentColor,currentColor)_50%/2px_12px_no-repeat,linear-gradient(currentColor,currentColor)_50%/12px_2px_no-repeat]
                [.proposal-comments-heading_>_&::before]:w-3.5 [.proposal-comments-heading_>_&::before]:h-3.5
                [.proposal-comments-heading_>_&::before]:block [.proposal-comment-actions_&]:rounded-[8px]
                [.proposal-comment-actions_&]:px-[15px] [.proposal-comment-form_&:disabled]:opacity-60
                [.proposal-comment-form_&:disabled]:cursor-default min-h-11 text-[var(--case-accent)] whitespace-nowrap
                bg-[#ffbe9f13] [border:1px_solid_#a2756a] rounded-full justify-center items-center gap-[7px] py-1 px-3
                text-[.875rem] font-[650] inline-flex [&:hover:not(:disabled)]:bg-[#ffbe9f26] [&_span]:tabular-nums
                [&_span]:text-center [&_span]:bg-[#ffbe9f26] [&_span]:rounded-full [&_span]:min-w-[1.65em] [&_span]:px-1
              `} type="button" disabled={pending} onClick={() => dialog.current?.close()}>
                取消
              </button>
              <button className={`
                criminals-comment-button [.proposal-comments-heading_>_&]:cursor-pointer
                [.proposal-comments-heading_>_&]:gap-[9px] [.proposal-comments-heading_>_&]:px-4
                [.proposal-comments-heading_>_&::before]:[content:""]
                [.proposal-comments-heading_>_&::before]:[background:linear-gradient(currentColor,currentColor)_50%/2px_12px_no-repeat,linear-gradient(currentColor,currentColor)_50%/12px_2px_no-repeat]
                [.proposal-comments-heading_>_&::before]:w-3.5 [.proposal-comments-heading_>_&::before]:h-3.5
                [.proposal-comments-heading_>_&::before]:block [.proposal-comment-actions_&]:rounded-[8px]
                [.proposal-comment-actions_&]:px-[15px] [.proposal-comment-form_&:disabled]:opacity-60
                [.proposal-comment-form_&:disabled]:cursor-default min-h-11 text-[var(--case-accent)] whitespace-nowrap
                bg-[#ffbe9f13] [border:1px_solid_#a2756a] rounded-full justify-center items-center gap-[7px] py-1 px-3
                text-[.875rem] font-[650] inline-flex [&:hover:not(:disabled)]:bg-[#ffbe9f26] [&_span]:tabular-nums
                [&_span]:text-center [&_span]:bg-[#ffbe9f26] [&_span]:rounded-full [&_span]:min-w-[1.65em] [&_span]:px-1
              `} type="submit" disabled={pending || composing || length < minCommentLength || length > maxProposalCommentLength}>
                {pending ? "发布中…" : "发布评论"}
              </button>
            </div>
          </div>
        </form>
      </dialog>
    </>
  );
}
