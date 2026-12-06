"use client";

import { useState } from "react";
import { flowers } from "@/app/heroes/huijian/memorial/flowers";
import { addApprovedMemorialOffering } from "../actions";
import AdminAddDialog from "./admin-add-dialog";

export default function AddMemorialForm() {
  const [tribute, setTribute] = useState("");

  return (
    <AdminAddDialog
      title="添加祭奠记录"
      successMessage="祭奠记录添加成功"
      canSubmit={Boolean(tribute.trim())}
      resetFields={() => setTribute("")}
      save={addApprovedMemorialOffering}
    >
      {(saving) => (
        <>
          <label>鲜花
            <select name="flower" disabled={saving}>
              {flowers.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
            </select>
          </label>
          <label><span className="admin-add-label">悼词 <small>{tribute.length} / 40</small></span>
            <textarea name="tribute" placeholder="写下悼词…" required maxLength={40} rows={4} readOnly={saving}
              value={tribute} onChange={(event) => setTribute(event.target.value)} />
          </label>
        </>
      )}
    </AdminAddDialog>
  );
}
