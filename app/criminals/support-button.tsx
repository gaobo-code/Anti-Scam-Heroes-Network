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
    <svg className={`
      criminals-support-spinner w-4.5 h-4.5 [animation:.8s_linear_infinite_criminals-support-spin]
      motion-reduce:[animation:none]
    `} viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
    <div className={`
      criminals-support [.proposal-summary-support_&]:[border:0] [.proposal-summary-support_&]:p-0
      [.proposal-summary-support_&_button]:rounded-[8px] [.proposal-summary-support_&_button]:min-w-25
      max-[767.001px]:[.proposal-summary-support_&_button]:text-[.9375rem]
      [.proposal-summary-support_&_button[data-loading-proposal]]:opacity-100 [border-top:1px_solid_#f3b9a334]
      flex-wrap justify-between items-center gap-y-2.5 gap-x-3.5 pt-[15px] flex
      [&_button]:[--supported-background:#ffbe9f13] [&_button]:[--supported-border:#a2756a]
      [&_button]:[border:1px_solid_var(--loading-support-border,#ffd0b7)]
      [&_button]:[background:var(--loading-support-background,linear-gradient(120deg,_#ffd0b0,_#ffab90))]
      [&_button]:min-w-23.5 [&_button]:min-h-11 [&_button]:text-[var(--loading-support-color,#231c1a)]
      [&_button]:cursor-pointer [&_button]:rounded-full [&_button]:justify-center [&_button]:items-center
      [&_button]:gap-[7px] [&_button]:py-[5px] [&_button]:px-[13px] [&_button]:font-[750] [&_button]:inline-flex
      [&_button_span]:text-center [&_button_span]:w-4 [&_button_span]:text-[1.0625rem]
      [&_button[aria-pressed="true"]]:[border-color:var(--supported-border)]
      [&_button[aria-pressed="true"]]:[background:var(--supported-background)]
      [&_button[aria-pressed="true"]]:text-[var(--case-accent)] [&_button:disabled]:opacity-60
      [&_button:disabled]:cursor-default [&_button:hover:not(:disabled)]:[filter:brightness(1.12)]
    `}>
      <span className={`
        criminals-support-count [.proposal-summary-support_&]:text-[#d9c8ce] [.proposal-summary-support_&]:gap-1.5
        [.proposal-summary-support_&_strong]:text-[var(--proposal-support-count-size)]
        [.proposal-summary-support_&_strong]:[overflow-wrap:anywhere] [.proposal-summary-support_&_strong]:leading-[1]
        text-[#e1cdd0] tabular-nums gap-1 text-[.875rem] leading-[1.2] grid [&_strong]:text-[var(--case-text)]
        [&_strong]:text-[clamp(1.375rem,2.3vw,1.75rem)] [&_strong]:font-[750]
      `} role="status">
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
