"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { maxSupportCount } from "@/lib/sentencing-proposals";

const supportEvent = "huijian:case-support";
const sessionSupport = new Map<string, SupportStatus>();
const countFormat = new Intl.NumberFormat("zh-CN");

type SupportStatus = "0" | "1" | "supported";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(supportEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(supportEvent, onChange);
  };
}

function getServerSnapshot(): SupportStatus {
  return "0";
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
};

export default function SupportButton({ caseId, caseLabel, initialCount }: SupportButtonProps) {
  const storageKey = `huijian-case-support:${caseId}`;
  const status = useSyncExternalStore(subscribe, () => getSupport(storageKey), getServerSnapshot);
  const supported = status !== "0";
  const [displayed, setDisplayed] = useState<{ base: number; count: number }>();
  const requestQueue = useRef(Promise.resolve());
  // A legacy local vote was never included in the database total.
  const count = displayed?.base === initialCount
    ? displayed.count
    : Math.max(0, Math.min(maxSupportCount, initialCount + Number(status === "1")));

  function toggleSupport() {
    const previous = getSupport(storageKey);
    const next = previous === "0";
    setDisplayed({ base: initialCount, count: Math.max(0, Math.min(maxSupportCount, count + (next ? 1 : -1))) });
    try {
      window.localStorage.setItem(storageKey, next ? "supported" : "0");
      sessionSupport.delete(storageKey);
    } catch {
      sessionSupport.set(storageKey, next ? "supported" : "0");
    }
    window.dispatchEvent(new Event(supportEvent));
    if (previous === "1") return; // Undo a legacy vote that only existed locally.

    requestQueue.current = requestQueue.current.then(async () => {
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
  }

  return (
    <div className="criminals-support">
      <span className="criminals-support-count" role="status">
        <strong>{countFormat.format(count)}</strong>
        <span>人支持</span>
      </span>
      <button type="button" aria-label={`支持${caseLabel}的判刑主张`} aria-pressed={supported} onClick={toggleSupport}>
        <span aria-hidden="true">{supported ? "✓" : "+"}</span>
        {supported ? "已支持" : "支持"}
      </button>
    </div>
  );
}
