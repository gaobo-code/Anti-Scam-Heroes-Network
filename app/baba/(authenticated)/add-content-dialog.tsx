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
      <button ref={trigger} className="admin-add-primary" type="button" aria-haspopup="dialog" onClick={openDialog}>
        <span aria-hidden="true">＋</span> 添加数据
      </button>
      <dialog ref={dialog} className="admin-add-dialog" aria-labelledby={titleId}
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
          {error && <p className="admin-error" role="alert">{error}</p>}
          <div className="admin-add-actions">
            <button type="button" disabled={saving} onClick={() => dialog.current?.close()}>取消</button>
            <button className="admin-add-primary" type="submit" disabled={saving}>{saving ? "正在发布…" : "直接发布"}</button>
          </div>
        </form>
      </dialog>
    </>
  );
}
