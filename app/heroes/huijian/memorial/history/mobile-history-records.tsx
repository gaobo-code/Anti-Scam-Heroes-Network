"use client";

import { useEffect, useRef, useState } from "react";
import { loadApprovedHistoryPage } from "./actions";
import { HistoryLoading, HistoryResults } from "./history-results";
import type { ApprovedHistoryPage } from "./queries";

export default function MobileHistoryRecords({ page }: { page: number }) {
  const [view, setView] = useState<ApprovedHistoryPage | "waiting" | "loading" | "error">("waiting");
  const [attempt, setAttempt] = useState(0);
  const request = useRef<Promise<ApprovedHistoryPage> | null>(null);

  useEffect(() => {
    const [navigation] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    const isReload = attempt === 0 && navigation?.type === "reload" &&
      new URL(navigation.name).pathname === window.location.pathname;
    let active = true;
    let frame = 0;

    function loadWhenReady() {
      if (!request.current) {
        if (isReload && window.scrollY !== 0) {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
          frame = window.requestAnimationFrame(loadWhenReady);
          return;
        }

        setView("loading");
        request.current = loadApprovedHistoryPage(page);
      }

      void request.current.then(
        (history) => { if (active) setView(history); },
        () => { if (active) setView("error"); },
      );
    }

    function scheduleLoad() {
      frame = window.requestAnimationFrame(loadWhenReady);
    }

    if (isReload && document.readyState !== "complete") {
      window.addEventListener("pageshow", scheduleLoad, { once: true });
    } else {
      scheduleLoad();
    }

    return () => {
      active = false;
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pageshow", scheduleLoad);
    };
  }, [page, attempt]);

  if (view === "waiting" || view === "loading") {
    return <HistoryLoading waiting={view === "waiting"} />;
  }

  if (view === "error") {
    return (
      <div className="history-records history-table-frame" id="history-records">
        <div className="history-empty">
          <p role="alert">加载祭奠记录失败</p>
          <div className="history-page-buttons">
            <button type="button" onClick={() => {
              request.current = null;
              setAttempt((count) => count + 1);
            }}>重试</button>
          </div>
        </div>
      </div>
    );
  }

  return <HistoryResults history={view} />;
}
