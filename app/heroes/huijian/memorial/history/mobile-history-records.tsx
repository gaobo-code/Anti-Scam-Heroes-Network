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
      <div className={`
        history-records history-table-frame [border:1px_solid_var(--line)] bg-[#20262a] rounded-[13px] mt-2
        scroll-mt-4.5 overflow-hidden
      `} id="history-records">
        <div className={`
          history-empty isolate text-center
          [background:radial-gradient(at_50%_31%,#d5ee910d,#0000_45%),radial-gradient(at_50%_35%,#2e3b31,#202925_59%,#1d2427)]
          [place-content:center] justify-items-center gap-[17px] min-h-[clamp(234px,74vh_-_290px,352px)] py-9 px-6 grid
          relative [&::before]:-z-1 [&::before]:[content:""]
          [&::before]:[background:radial-gradient(circle,#d5ee912b_1px,#0000_1px)_50%/14px_14px] [&::before]:absolute
          [&::before]:inset-0 [&::before]:[mask-image:linear-gradient(90deg,#0009,#0000_37%_63%,#0009)] [&::after]:-z-1
          [&::after]:pointer-events-none [&::after]:[content:""] [&::after]:[border:1px_solid_#d5ee9130]
          [&::after]:rounded-[8px] [&::after]:absolute [&::after]:inset-[13px]
          [&::after]:[mask-image:linear-gradient(90deg,#000,#0000_31%_69%,#000)] [&_p]:text-[var(--ink)]
          [&_p]:tracking-[.06em] [&_p]:m-0 [&_p]:[font-family:Songti_SC,STSong,SimSun,serif]
          [&_p]:text-[clamp(22px,2.4vw,30px)] [&_p]:font-bold [&_p]:leading-[1.3] [&_p::after]:[content:""]
          [&_p::after]:[background:radial-gradient(circle,#d5ee918c_0_2px,#0000_2.5px),radial-gradient(circle_at_15%,#d5ee9140_0_1px,#0000_1.5px),radial-gradient(circle_at_85%,#d5ee9140_0_1px,#0000_1.5px)]
          [&_p::after]:w-10.5 [&_p::after]:h-[5px] [&_p::after]:mt-4.5 [&_p::after]:mr-auto [&_p::after]:mb-0
          [&_p::after]:ml-auto [&_p::after]:block
        `}>
          <p role="alert">加载祭奠记录失败</p>
          <div className={`
            history-page-buttons flex-wrap gap-1.5 flex [&_:is(a,_button)]:[border:1px_solid_var(--line)]
            [&_:is(a,_button)]:min-w-9 [&_:is(a,_button)]:min-h-9 [&_:is(a,_button)]:text-[var(--ink)]
            [&_:is(a,_button)]:cursor-pointer [&_:is(a,_button)]:bg-[#20262a] [&_:is(a,_button)]:rounded-[7px]
            [&_:is(a,_button)]:[place-items:center] [&_:is(a,_button)]:py-[5px] [&_:is(a,_button)]:px-[9px]
            [&_:is(a,_button)]:text-[13px] [&_:is(a,_button)]:inline-grid
            [&_:is(a,_button):hover:not(:disabled)]:[border-color:#d5ee9173]
            [&_a[aria-current="page"]]:[border-color:var(--accent)] [&_a[aria-current="page"]]:[background:var(--accent)]
            [&_a[aria-current="page"]]:text-[#26352b] [&_a[aria-current="page"]]:font-bold [&_button:disabled]:opacity-45
            [&_button:disabled]:cursor-default
          `}>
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
