"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { flowers } from "../flowers";
import { loadOlderApprovedHistory } from "./actions";

type HistoryRecord = {
  id: number;
  dateTime: string;
  flower: string;
  tribute: string;
};

const mobileQuery = "(max-width: 767px), (hover: none) and (pointer: coarse)";
const historyPath = "/heroes/huijian/memorial/history";

const dateFormat = new Intl.DateTimeFormat("zh-CN", {
  timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit",
});
const timeFormat = new Intl.DateTimeFormat("zh-CN", {
  timeZone: "Asia/Shanghai", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});

function subscribeToMobileQuery(onChange: () => void) {
  const media = window.matchMedia(mobileQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function isMobileLayout() {
  return window.matchMedia(mobileQuery).matches;
}

function isMobileOnServer() {
  return false;
}

function pageHref(page: number) {
  return `${historyPath}${page === 1 ? "" : `?page=${page}`}#history-records`;
}

export default function HistoryRecords({
  records, page = 1, pageCount = 0, start = 0, total = 0,
}: {
  records: HistoryRecord[];
  page?: number;
  pageCount?: number;
  start?: number;
  total?: number;
}) {
  const isMobile = useSyncExternalStore(subscribeToMobileQuery, isMobileLayout, isMobileOnServer);
  const [older, setOlder] = useState<HistoryRecord[]>([]);
  const [hasMore, setHasMore] = useState(page < pageCount);
  const [loadingMore, setLoadingMore] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const loadMoreRef = useRef<HTMLButtonElement>(null);
  const loadInFlight = useRef(false);
  const firstPageNumber = Math.max(1, page - 2);
  const lastPageNumber = Math.min(pageCount, page + 2);
  const pageNumbers = Array.from({ length: lastPageNumber - firstPageNumber + 1 }, (_, index) => firstPageNumber + index);
  const visibleRecords = isMobile ? [...records, ...older] : records;
  const showMobileTotal = start === 0 && !hasMore && !loadingMore;
  const lastId = visibleRecords.at(-1)?.id;

  const loadMore = useCallback(async () => {
    if (!lastId || !hasMore || loadInFlight.current) return;

    loadInFlight.current = true;
    setLoadingMore(true);
    setLoadError(false);
    try {
      const next = await loadOlderApprovedHistory(lastId);
      setOlder((previous) => [...previous, ...next.records]);
      setHasMore(next.hasMore);
    } catch {
      setLoadError(true);
    } finally {
      loadInFlight.current = false;
      setLoadingMore(false);
    }
  }, [hasMore, lastId]);

  useEffect(() => {
    const trigger = loadMoreRef.current;
    if (!isMobile || !trigger || loadingMore || loadError || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      void loadMore();
    }, { rootMargin: "0px 0px 100px" });

    observer.observe(trigger);
    return () => observer.disconnect();
  }, [isMobile, loadError, loadMore, loadingMore]);

  return (
    <section className={`history-records mt-2 scroll-mt-4.5`} id="history-records" aria-label="祭奠记录">
      <div className={`history-table-frame [border:1px_solid_var(--line)] bg-[#20262a] rounded-[13px] overflow-hidden`}>
        <table className={`
          history-table [border-collapse:collapse] [table-layout:fixed] text-left w-full
          max-[600.001px]:[&_th]:[vertical-align:top] [&_th]:[vertical-align:middle] [&_th]:text-[#cfdbcb]
          [&_th]:tracking-[.06em] [&_th]:bg-[#2a3331] max-[600.001px]:[&_th]:py-[11px] max-[600.001px]:[&_th]:px-[7px]
          [&_th]:py-[15px] [&_th]:px-[clamp(14px,2.1vw,25px)] [&_th]:text-[13px] [&_th]:font-semibold
          max-[600.001px]:[&_td]:[vertical-align:top] [&_td]:[vertical-align:middle]
          [&_td]:[border-top:1px_solid_var(--line)] max-[600.001px]:[&_td]:py-[11px] max-[600.001px]:[&_td]:px-[7px]
          [&_td]:py-[15px] [&_td]:px-[clamp(14px,2.1vw,25px)] [&_td]:text-[14px]
          [&_:is(.history-date-column,_.history-flower-column)]:text-center [&_tbody_tr:nth-child(even)]:bg-[#ffffff03]
          [&_tbody_tr:hover]:bg-[#d5ee9109]
        `} aria-label="祭奠记录">
          <thead>
            <tr>
              <th className={`history-date-column max-[600.001px]:[.history-table_th&]:w-22 [.history-table_th&]:w-[clamp(160px,17vw,195px)]`} scope="col" aria-sort="descending">日期</th>
              <th className={`history-flower-column [.history-table_th&]:w-[clamp(112px,13vw,156px)]`} scope="col">鲜花</th>
              <th scope="col">悼词</th>
            </tr>
          </thead>
          <tbody>
            {visibleRecords.map((record) => {
              const date = new Date(record.dateTime);
              const flower = flowers.find(({ id }) => id === record.flower);

              return (
                <tr key={record.id}>
                  <td className={`history-date-column max-[600.001px]:[.history-table_th&]:w-22 [.history-table_th&]:w-[clamp(160px,17vw,195px)]`}>
                    <time className={`
                      history-date whitespace-nowrap tabular-nums max-[600.001px]:text-[13px] text-[14px] block
                      [&_span]:text-[var(--muted)] [&_span]:[margin-inline-start:4px] [&_span]:text-[12px]
                    `} dateTime={record.dateTime}>
                      {dateFormat.format(date)}{" "}
                      <span>{timeFormat.format(date)}</span>
                    </time>
                  </td>
                  <td className={`history-flower-column [.history-table_th&]:w-[clamp(112px,13vw,156px)]`}>
                    {flower ? (
                      <span className={`
                        history-flower whitespace-nowrap bg-[#ffffff09] rounded-[6px] items-center gap-[7px] py-1 px-[9px] inline-flex
                        [&_span]:text-[15px] [&_span]:leading-[1]
                      `}>
                        <span aria-hidden="true" style={{ color: `#${flower.color.toString(16)}` }}>{flower.icon}</span>
                        {flower.name}
                      </span>
                    ) : record.flower}
                  </td>
                  <td className={`
                    history-tribute [.history-table_td&]:text-[var(--ink)] [.history-table_td&]:[overflow-wrap:anywhere]
                    max-[600.001px]:[.history-table_td&]:text-[13px] [.history-table_td&]:text-[15px]
                    [.history-table_td&]:leading-[1.75]
                  `}>{record.tribute}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {total > 0 && <div className={`
        history-pagination flex-wrap justify-between items-center gap-y-3 gap-x-5 mt-4 flex [&_p]:text-[var(--muted)]
        [&_p]:tabular-nums [&_p]:m-0 [&_p]:text-[13px]
      `}>
        <p role="status">显示第 {start + 1}–{start + records.length} 条，共 {total} 条</p>
        {pageCount > 1 && (
          <nav className={`
            history-page-buttons flex-wrap gap-1.5 flex [&_:is(a,_button)]:[border:1px_solid_var(--line)]
            [&_:is(a,_button)]:min-w-9 [&_:is(a,_button)]:min-h-9 [&_:is(a,_button)]:text-[var(--ink)]
            [&_:is(a,_button)]:cursor-pointer [&_:is(a,_button)]:bg-[#20262a] [&_:is(a,_button)]:rounded-[7px]
            [&_:is(a,_button)]:[place-items:center] [&_:is(a,_button)]:py-[5px] [&_:is(a,_button)]:px-[9px]
            [&_:is(a,_button)]:text-[13px] [&_:is(a,_button)]:inline-grid
            [&_:is(a,_button):hover:not(:disabled)]:[border-color:#d5ee9173]
            [&_a[aria-current="page"]]:[border-color:var(--accent)] [&_a[aria-current="page"]]:[background:var(--accent)]
            [&_a[aria-current="page"]]:text-[#26352b] [&_a[aria-current="page"]]:font-bold [&_button:disabled]:opacity-45
            [&_button:disabled]:cursor-default
          `} aria-label="祭奠记录分页">
            {page === 1 ? <button disabled>上一页</button> : <Link href={pageHref(page - 1)}>上一页</Link>}
            {pageNumbers.map((number) => (
              <Link
                key={number}
                href={pageHref(number)}
                aria-label={`第 ${number} 页`}
                aria-current={page === number ? "page" : undefined}
              >
                {number}
              </Link>
            ))}
            {page === pageCount ? <button disabled>下一页</button> : <Link href={pageHref(page + 1)}>下一页</Link>}
          </nav>
        )}
      </div>}

      {(hasMore || showMobileTotal) && (
        <div className={`
          history-mobile-controls [&_p]:text-[var(--muted)] [&_p]:tabular-nums [&_p]:m-0 [&_p]:text-[13px]
          [&_button]:[border:1px_solid_var(--line)] [&_button]:min-w-9 [&_button]:min-h-11 [&_button]:text-[var(--ink)]
          [&_button]:cursor-pointer [&_button]:py-[5px] [&_button]:px-[9px] [&_button]:bg-[#20262a]
          [&_button]:rounded-[7px] [&_button]:[place-items:center] [&_button]:px-4.5 [&_button]:text-[13px]
          [&_button]:inline-grid [&_button:hover:not(:disabled)]:[border-color:#d5ee9173] [overflow-anchor:none]
          grid-cols-[1fr] justify-items-center gap-[9px] mt-[17px] hidden
        `}>
          {loadError && <p role="status">加载失败，请重试。</p>}
          {hasMore && (
            <button
              type="button"
              ref={loadMoreRef}
              disabled={loadingMore}
              onClick={() => void loadMore()}
            >
              {loadingMore ? "正在加载…" : "加载更多"}
            </button>
          )}
          {showMobileTotal && <p role="status">共 {visibleRecords.length} 条祭奠记录</p>}
        </div>
      )}
    </section>
  );
}
