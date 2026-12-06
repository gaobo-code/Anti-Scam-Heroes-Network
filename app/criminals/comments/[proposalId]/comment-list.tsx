"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ProposalCommentBatch } from "@/lib/sentencing-proposal-comments";
import { loadOlderComments } from "./actions";

const commentDate = new Intl.DateTimeFormat("zh-CN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Shanghai",
});

export default function CommentList({ proposalId, initial }: { proposalId: string; initial: ProposalCommentBatch }) {
  const [older, setOlder] = useState<ProposalCommentBatch["records"]>([]);
  const [hasMore, setHasMore] = useState(initial.hasMore);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const sentinel = useRef<HTMLDivElement>(null);
  const requestInFlight = useRef(false);
  const records = [...initial.records, ...older];
  const lastId = older[older.length - 1]?.id ?? initial.records[initial.records.length - 1]?.id;

  const loadMore = useCallback(async () => {
    if (lastId === undefined || !hasMore || requestInFlight.current) return;

    requestInFlight.current = true;
    setStatus("loading");
    try {
      const batch = await loadOlderComments(proposalId, lastId);
      setOlder((previous) => [...previous, ...batch.records]);
      setHasMore(batch.hasMore);
      setStatus("idle");
    } catch {
      setStatus("error");
    } finally {
      requestInFlight.current = false;
    }
  }, [hasMore, lastId, proposalId]);

  useEffect(() => {
    const target = sentinel.current;
    if (!target || status !== "idle" || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      void loadMore();
    }, { rootMargin: "0px 0px 100px" });

    observer.observe(target);
    return () => observer.disconnect();
  }, [loadMore, status]);

  return (
    <>
      <ol className="proposal-comment-list">
        {records.map(({ id, body, dateTime }) => (
          <li key={id}>
            <p>{body}</p>
            <time dateTime={dateTime}>{commentDate.format(new Date(dateTime))}</time>
          </li>
        ))}
      </ol>
      {hasMore && (
        <div className="proposal-comments-load-more" ref={sentinel}>
          {status === "loading" ? (
            <div role="status">
              <span className="sr-only">正在加载更多评论</span>
              <span className="proposal-support-loading-icon" aria-hidden="true" />
            </div>
          ) : (
            <>
              {status === "error" && <p role="alert">评论暂时无法加载。</p>}
              <button className="criminals-comment-button" type="button" onClick={() => void loadMore()}>
                {status === "error" ? "重试" : "加载更多"}
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}
