"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { maxSupportCount, proposalSupportEvent, proposalSupportStorageKey } from "@/lib/sentencing-proposals";

const sessionSupport = new Map<string, SupportStatus>();
const supportChanges = new Map<string, SupportChange>();
const requestQueues = new Map<string, Promise<void>>();
const countFormat = new Intl.NumberFormat("zh-CN");

type SupportStatus = "0" | "1" | "supported";
type SupportChange = { status: SupportStatus; base: number; count: number };

function subscribe(onChange: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === null) supportChanges.clear();
    else supportChanges.delete(event.key);
    onChange();
  }
  window.addEventListener("storage", onStorage);
  window.addEventListener(proposalSupportEvent, onChange);
  window.addEventListener("pageshow", onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(proposalSupportEvent, onChange);
    window.removeEventListener("pageshow", onChange);
  };
}

function getServerSnapshot() {
  return null;
}

function getSupport(key: string): SupportStatus {
  const sessionValue = sessionSupport.get(key);
  if (sessionValue !== undefined) return sessionValue;

  try {
    const value = window.localStorage.getItem(key);
    if (value === "1" || value === "supported") return value;
  } catch {
    return "0";
  }
  return "0";
}

type SupportButtonProps = {
  caseId: string;
  caseLabel: string;
  initialCount: number;
  loadingIndicator?: ReactNode;
};

export default function SupportButton({
  caseId,
  caseLabel,
  initialCount,
  loadingIndicator = (
    <svg className="criminals-support-spinner" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="42 15" />
    </svg>
  ),
}: SupportButtonProps) {
  const storageKey = proposalSupportStorageKey(caseId);
  const snapshot = useSyncExternalStore<SupportStatus | SupportChange | null>(subscribe, () => {
    const status = getSupport(storageKey);
    const change = supportChanges.get(storageKey);
    return change?.status === status ? change : status;
  }, getServerSnapshot);
  const change = typeof snapshot === "object" ? snapshot : null;
  const status = typeof snapshot === "string" ? snapshot : snapshot?.status;
  const loading = status === undefined;
  const supported = status === "1" || status === "supported";
  // A legacy local vote was never included in the database total.
  const count = change?.base === initialCount
    ? change.count
    : Math.max(0, Math.min(maxSupportCount, initialCount + Number(status === "1")));

  function toggleSupport() {
    const previous = getSupport(storageKey);
    const next = previous === "0";
    const nextStatus = next ? "supported" : "0";
    supportChanges.set(storageKey, {
      status: nextStatus,
      base: initialCount,
      count: Math.max(0, Math.min(maxSupportCount, count + (next ? 1 : -1))),
    });
    try {
      window.localStorage.setItem(storageKey, nextStatus);
      sessionSupport.delete(storageKey);
    } catch {
      sessionSupport.set(storageKey, nextStatus);
    }
    window.dispatchEvent(new Event(proposalSupportEvent));
    if (previous === "1") return; // Undo a legacy vote that only existed locally.

    const request = (requestQueues.get(storageKey) ?? Promise.resolve()).then(async () => {
      try {
        await fetch("/criminals/support", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ caseId, supported: next }),
          keepalive: true,
        });
      } catch {
        // Keep the local choice and count if the request fails.
      }
    });
    requestQueues.set(storageKey, request);
    void request.then(() => {
      if (requestQueues.get(storageKey) === request) requestQueues.delete(storageKey);
    });
  }

  return (
    <div className="criminals-support">
      <span className="criminals-support-count" role="status">
        <strong>{countFormat.format(count)}</strong>
        <span>人支持</span>
      </span>
      <button
        type="button"
        aria-label={loading ? "正在读取支持状态" : `支持${caseLabel}的判刑主张`}
        aria-pressed={loading ? undefined : supported}
        data-loading-proposal={loading ? caseId : undefined}
        disabled={loading}
        onClick={toggleSupport}
      >
        {loading ? loadingIndicator : <><span aria-hidden="true">{supported ? "✓" : "+"}</span>{supported ? "已支持" : "支持"}</>}
      </button>
    </div>
  );
}
