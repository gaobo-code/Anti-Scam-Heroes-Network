"use client";

import { useState } from "react";
import { getCommentLength, maxCommentLength, minCommentLength, proposalList } from "@/lib/sentencing-proposals";
import AdminAddDialog from "../admin-add-dialog";
import { addApprovedComment } from "./actions";

export default function AddCommentForm() {
  const [proposalId, setProposalId] = useState("");
  const [body, setBody] = useState("");
  const [bodyBeforeComposition, setBodyBeforeComposition] = useState<string | null>(null);
  const length = getCommentLength(bodyBeforeComposition ?? body);

  return (
    <AdminAddDialog
      title="添加评论"
      successMessage="评论添加成功"
      canSubmit={Boolean(proposalId) && bodyBeforeComposition === null && length >= minCommentLength && length <= maxCommentLength}
      resetFields={() => {
        setProposalId("");
        setBody("");
        setBodyBeforeComposition(null);
      }}
      save={addApprovedComment}
    >
      {(saving) => (
        <>
          <label>判刑主张
            <select name="proposalId" required disabled={saving} value={proposalId} onChange={(event) => setProposalId(event.target.value)}>
              <option value="" disabled>请选择判刑主张</option>
              {proposalList.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
            </select>
          </label>
          <label>
            <span className="admin-add-label">评论 <small>{length} / {maxCommentLength}</small></span>
            <textarea
              name="body"
              rows={4}
              required
              readOnly={saving}
              value={body}
              placeholder={`请输入 ${minCommentLength}–${maxCommentLength} 字的评论`}
              onChange={(event) => setBody(event.target.value)}
              onCompositionStart={() => setBodyBeforeComposition(body)}
              onCompositionEnd={(event) => {
                setBody(event.currentTarget.value);
                setBodyBeforeComposition(null);
              }}
            />
          </label>
        </>
      )}
    </AdminAddDialog>
  );
}
