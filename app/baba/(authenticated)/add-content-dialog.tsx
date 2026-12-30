"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { flowers } from "@/app/heroes/huijian/memorial/flowers";
import {
  huijianCommentTopic, maxCommentLength, maxProposalCommentLength, minCommentLength, proposalList,
} from "@/lib/sentencing-proposals";
import { useAdminToast } from "./admin-toast";
import { addApprovedContent, type ReviewSource } from "./review-actions";

export default function AddContentDialog() {
  const showToast = useAdminToast();
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const [source, setSource] = useState<ReviewSource>("memorial");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const commentLimit = source === "hero" ? maxCommentLength : maxProposalCommentLength;

  function openDialog() {
    setSource("memorial");
    setError(null);
    form.current?.reset();
    dialog.current?.showModal();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;

    const data = new FormData(event.currentTarget);
    setSaving(true);
    setError(null);
    try {
      const message = await addApprovedContent(data);
      if (message) {
        setError(message);
      } else {
        dialog.current?.close();
        showToast("数据已添加");
      }
    } catch {
      setError("提交失败，请刷新页面确认发布结果后重试。");
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <button ref={trigger} className={`
        admin-add-primary [border:1px_solid_var(--admin-border)] rounded-[8px] min-h-11 py-2 px-3.5 text-[.875rem]
        font-[650] [.admin_button&]:[background:var(--admin-accent)] [.admin_button&]:text-[#fff]
        [.admin_button&]:[border-color:#0000] [.admin_button&:hover:not(:disabled)]:bg-[#4230bb]
      `} type="button" aria-haspopup="dialog" onClick={openDialog}>
        <span aria-hidden="true">＋</span> 添加数据
      </button>
      <dialog ref={dialog} className={`
        admin-add-dialog [border:1px_solid_var(--admin-border)] w-[min(460px,100%_-_24px)] max-h-[calc(100dvh_-_24px)]
        text-[var(--admin-ink)] overscroll-contain bg-[#fff] rounded-[14px] m-auto p-[clamp(16px,4vw,24px)] fixed
        inset-0 [box-shadow:0_16px_48px_#171b3233] [&::backdrop]:bg-[#171b3273] [&_h2]:mt-0 [&_h2]:mr-0 [&_h2]:mb-4
        [&_h2]:ml-0 [&_h2]:text-[1.125rem] [&_h2]:font-bold [&_form]:gap-3 [&_form]:min-w-0 [&_form]:grid
        [&_label]:gap-1.5 [&_label]:min-w-0 [&_label]:text-[.875rem] [&_label]:font-[650] [&_label]:grid
        [&_:is(input,_select,_textarea)]:bg-[#fafaff] [&_:is(input,_select,_textarea)]:[border:1px_solid_#cdd1e1]
        [&_:is(input,_select,_textarea)]:rounded-[8px] [&_:is(input,_select,_textarea)]:w-full
        [&_:is(input,_select,_textarea)]:min-h-11 [&_:is(input,_select,_textarea)]:py-2
        [&_:is(input,_select,_textarea)]:px-3 [&_:is(input,_select,_textarea)]:text-[1rem]
        [&_:is(input,_select,_textarea)]:font-normal
        [&_:is(select,_textarea):focus-visible]:[outline:2px_solid_var(--admin-accent)]
        [&_:is(select,_textarea):focus-visible]:[outline-offset:2px] [&_textarea]:resize-y
      `} aria-labelledby={titleId}
        onClose={() => trigger.current?.focus()}
        onCancel={(event) => { if (saving) event.preventDefault(); }}>
        <h2 id={titleId}>添加数据</h2>
        <form ref={form} onSubmit={submit} aria-busy={saving}>
          <label>数据类型
            <select name="source" value={source} disabled={saving} onChange={(event) => {
              setSource(event.target.value as ReviewSource);
              setError(null);
            }}>
              <option value="memorial">祭奠记录</option>
              <option value="hero">英雄评论</option>
              <option value="proposal">判刑主张评论</option>
            </select>
          </label>
          {source === "memorial" && (
            <label>鲜花
              <select name="flower" disabled={saving}>
                {flowers.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
              </select>
            </label>
          )}
          {source === "hero" && <label>英雄<input value={huijianCommentTopic.name} readOnly /></label>}
          {source === "proposal" && (
            <label>判刑主张
              <select name="proposalId" defaultValue="" required disabled={saving}>
                <option value="" disabled>请选择判刑主张</option>
                {proposalList.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
              </select>
            </label>
          )}
          <label>{source === "memorial" ? "悼词" : "评论"}
            <textarea name="body" rows={4} required readOnly={saving}
              placeholder={source === "memorial" ? "请输入 40 字以内的悼词" :
                `请输入 ${minCommentLength} 至 ${commentLimit} 字的评论`} />
          </label>
          {error && <p className={`admin-error text-[#a32422] bg-[#fff2f1] rounded-[8px] m-0 py-[9px] px-3 text-[.875rem] [.admin-review-form_&]:mt-2`} role="alert">{error}</p>}
          <div className={`
            admin-add-actions [&_button]:[border:1px_solid_var(--admin-border)] [&_button]:rounded-[8px]
            [&_button]:min-h-11 [&_button]:py-2 [&_button]:px-3.5 [&_button]:text-[.875rem] [&_button]:font-[650]
            [&_button:disabled]:[cursor:wait] [&_button:disabled]:opacity-65 justify-end gap-2 mt-1 flex
          `}>
            <button type="button" disabled={saving} onClick={() => dialog.current?.close()}>取消</button>
            <button className={`
              admin-add-primary [border:1px_solid_var(--admin-border)] rounded-[8px] min-h-11 py-2 px-3.5 text-[.875rem]
              font-[650] [.admin_button&]:[background:var(--admin-accent)] [.admin_button&]:text-[#fff]
              [.admin_button&]:[border-color:#0000] [.admin_button&:hover:not(:disabled)]:bg-[#4230bb]
            `} type="submit" disabled={saving}>{saving ? "正在发布…" : "直接发布"}</button>
          </div>
        </form>
      </dialog>
    </>
  );
}
