"use client";

import { useRef, useState, type FormEvent } from "react";
import { flowers } from "@/app/heroes/huijian/memorial/flowers";
import { addApprovedMemorialOffering } from "../actions";
import { useAdminToast } from "./admin-toast";

export default function AddMemorialForm() {
  const showToast = useAdminToast();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [tribute, setTribute] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    const data = new FormData(event.currentTarget);
    setSaving(true);
    setMessage("");
    try {
      const error = await addApprovedMemorialOffering(data);
      if (error) {
        setMessage(error);
      } else {
        dialog.current?.close();
        showToast("祭奠记录添加成功");
      }
    } catch {
      setMessage("提交失败，请刷新页面确认记录后重试。");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="admin-memorial-add">
      <button ref={trigger} className="admin-add-primary" type="button" aria-haspopup="dialog" onClick={() => {
        setMessage("");
        setTribute("");
        dialog.current?.querySelector("form")?.reset();
        dialog.current?.showModal();
      }}><span aria-hidden="true">＋</span> 添加祭奠记录</button>
      <dialog className="admin-add-dialog" ref={dialog} aria-labelledby="admin-add-title"
        onClose={() => trigger.current?.focus()}
        onCancel={(event) => { if (saving) event.preventDefault(); }}>
        <header>
          <h2 id="admin-add-title">添加祭奠记录</h2>
          <button type="button" className="admin-add-close" aria-label="关闭弹窗" disabled={saving}
            onClick={() => dialog.current?.close()}>×</button>
        </header>
        <form onSubmit={submit}>
          <label>鲜花
            <select name="flower" disabled={saving}>
              {flowers.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
            </select>
          </label>
          <label><span className="admin-add-label">悼词 <small>{tribute.length} / 40</small></span>
            <textarea name="tribute" placeholder="写下悼词…" required maxLength={40} rows={4} readOnly={saving}
              value={tribute} onChange={(event) => setTribute(event.target.value)} />
          </label>
          {message && <p role="alert">{message}</p>}
          <div className="admin-add-actions">
            <button type="button" disabled={saving} onClick={() => dialog.current?.close()}>取消</button>
            <button className="admin-add-primary" type="submit" disabled={saving || !tribute.trim()}>{saving ? "正在发布…" : "直接发布"}</button>
          </div>
        </form>
      </dialog>
    </div>
  );
}
