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
  records, page = 1, pageCount = 0, start = 0, total = 0, loading = false,
}: {
  records: HistoryRecord[];
  page?: number;
  pageCount?: number;
  start?: number;
  total?: number;
  loading?: boolean;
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
    <section className="history-records" id="history-records" aria-label="祭奠记录">
      <div className="history-table-frame">
        <table className="history-table" aria-label="祭奠记录">
          <colgroup>
            <col className="history-date-column" />
            <col className="history-flower-column" />
            <col />
          </colgroup>
          <thead className="history-table-head">
            <tr>
              <th scope="col" aria-sort="descending">日期</th>
              <th scope="col">鲜花</th>
              <th scope="col">悼词</th>
            </tr>
          </thead>
          <tbody>
            {records.length === 0 && (
              <tr>
                <td className="history-empty-cell" colSpan={3}>
                  <div className="history-empty" role="status">
                    <span className="history-empty-flower" aria-hidden="true">✿</span>
                    <p>{loading ? "正在加载祭奠记录…" : "暂无祭奠记录"}</p>
                  </div>
                </td>
              </tr>
            )}
            {visibleRecords.map((record) => {
              const date = new Date(record.dateTime);
              const flower = flowers.find(({ id }) => id === record.flower);

              return (
                <tr key={record.id}>
                  <td className="history-date-column">
                    <time className="history-date" dateTime={record.dateTime}>
                      {dateFormat.format(date)}{" "}
                      <span>{timeFormat.format(date)}</span>
                    </time>
                  </td>
                  <td className="history-flower-column">
                    {flower ? (
                      <span className="history-flower">
                        <span aria-hidden="true" style={{ color: `#${flower.color.toString(16)}` }}>{flower.icon}</span>
                        {flower.name}
                      </span>
                    ) : record.flower}
                  </td>
                  <td className="history-tribute">{record.tribute}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {total > 0 && <div className="history-pagination">
        <p role="status">显示第 {start + 1}–{start + records.length} 条，共 {total} 条</p>
        {pageCount > 1 && (
          <nav className="history-page-buttons" aria-label="祭奠记录分页">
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

      {total > 0 && <div className="history-mobile-controls">
        <p role="status">已显示 {visibleRecords.length} 条{loadError && "，加载失败，请重试。"}</p>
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
      </div>}
    </section>
  );
}
