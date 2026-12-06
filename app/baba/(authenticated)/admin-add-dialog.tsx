"use client";

import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useAdminToast } from "./admin-toast";

type AdminAddDialogProps = {
  title: string;
  successMessage: string;
  canSubmit: boolean;
  resetFields: () => void;
  save: (formData: FormData) => Promise<string | undefined | null>;
  children: (saving: boolean) => ReactNode;
};

export default function AdminAddDialog({ title, successMessage, canSubmit, resetFields, save, children }: AdminAddDialogProps) {
  const showToast = useAdminToast();
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving || !canSubmit) return;

    const data = new FormData(event.currentTarget);
    setSaving(true);
    setMessage("");
    try {
      const error = await save(data);
      if (error) {
        setMessage(error);
      } else {
        dialog.current?.close();
        showToast(successMessage);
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
        resetFields();
        form.current?.reset();
        dialog.current?.showModal();
      }}><span aria-hidden="true">＋</span> {title}</button>
      <dialog
        className="admin-add-dialog"
        ref={dialog}
        aria-labelledby={titleId}
        onClose={() => trigger.current?.focus()}
        onCancel={(event) => { if (saving) event.preventDefault(); }}
      >
        <header>
          <h2 id={titleId}>{title}</h2>
          <button type="button" className="admin-add-close" aria-label="关闭弹窗" disabled={saving}
            onClick={() => dialog.current?.close()}>×</button>
        </header>
        <form ref={form} onSubmit={submit}>
          {children(saving)}
          {message && <p role="alert">{message}</p>}
          <div className="admin-add-actions">
            <button type="button" disabled={saving} onClick={() => dialog.current?.close()}>取消</button>
            <button className="admin-add-primary" type="submit" disabled={saving || !canSubmit}>{saving ? "正在发布…" : "直接发布"}</button>
          </div>
        </form>
      </dialog>
    </div>
  );
}
