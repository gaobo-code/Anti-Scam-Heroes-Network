"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { ProposalCommentBatch } from "@/lib/sentencing-proposal-comments";
import { loadOlderComments } from "./actions";
import CommentForm from "./comment-form";

const commentDate = new Intl.DateTimeFormat("zh-CN", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: "Asia/Shanghai",
});

function formatCommentDate(dateTime: string) {
  const parts = Object.fromEntries(
    commentDate.formatToParts(new Date(dateTime)).map(({ type, value }) => [type, value]),
  );
  return `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}`;
}

export default function CommentList({ proposalId, initial }: { proposalId: string; initial: ProposalCommentBatch }) {
  const [visit, setVisit] = useState(0);
  const router = useRouter();

  useLayoutEffect(() => {
    return () => {
      // Reset the list and form even when Next.js hides this route instead of unmounting it.
      setVisit((previous) => previous + 1);
    };
  }, []);

  useEffect(() => {
    if (visit > 0) router.refresh();
  }, [router, visit]);

  return <CommentListContent key={visit} proposalId={proposalId} initial={initial} />;
}

function CommentListContent({ proposalId, initial }: { proposalId: string; initial: ProposalCommentBatch }) {
  const [localComments, setLocalComments] = useState<ProposalCommentBatch["records"]>([]);
  const [older, setOlder] = useState<ProposalCommentBatch["records"]>([]);
  const [hasMore, setHasMore] = useState(initial.hasMore);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const sentinel = useRef<HTMLDivElement>(null);
  const requestInFlight = useRef(false);
  const records = [...localComments, ...initial.records, ...older];
  const lastId = older[older.length - 1]?.id ?? initial.records[initial.records.length - 1]?.id;

  function addLocalComment(body: string) {
    const dateTime = new Date().toISOString();
    setLocalComments((previous) => [
      { id: (previous[0]?.id ?? 0) - 1, body, dateTime },
      ...previous,
    ]);
  }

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
    <section className="proposal-comments-panel" aria-labelledby="comments-title">
      <div className="proposal-comments-heading">
        <h2 id="comments-title">全部评论</h2>
        <CommentForm proposalId={proposalId} onCommentPosted={addLocalComment} />
      </div>
      {records.length > 0 ? (
        <ol className="proposal-comment-list">
          {records.map(({ id, body, dateTime }) => (
            <li key={id}>
              {id < 0 && <span className="proposal-comment-pending">评论待审核</span>}
              <p>{body}</p>
              <time dateTime={dateTime}>{formatCommentDate(dateTime)}</time>
            </li>
          ))}
        </ol>
      ) : (
        <div className="proposal-comments-empty" role="status">
          <span className="proposal-comments-empty-icon" aria-hidden="true" />
          <p>还没有评论</p>
        </div>
      )}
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
    </section>
  );
}
