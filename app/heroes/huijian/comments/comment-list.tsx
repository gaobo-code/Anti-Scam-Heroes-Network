"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { HeroCommentBatch } from "@/lib/hero-comments";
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

export default function CommentList({ hero, initial }: { hero: number; initial: HeroCommentBatch }) {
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

  return <CommentListContent key={visit} hero={hero} initial={initial} />;
}

function CommentListContent({ hero, initial }: { hero: number; initial: HeroCommentBatch }) {
  const [localComments, setLocalComments] = useState<HeroCommentBatch["records"]>([]);
  const [older, setOlder] = useState<HeroCommentBatch["records"]>([]);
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
      const batch = await loadOlderComments(hero, lastId);
      setOlder((previous) => [...previous, ...batch.records]);
      setHasMore(batch.hasMore);
      setStatus("idle");
    } catch {
      setStatus("error");
    } finally {
      requestInFlight.current = false;
    }
  }, [hasMore, lastId, hero]);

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
    <section className={`
      huijian-comments-panel [border:1px_solid_var(--case-line)]
      [background:linear-gradient(106deg,#2a222c,#24202a_60%,#1e1e27)] [--case-line:#473844] rounded-[16px] gap-3
      min-w-0 p-[clamp(16px,4vw,28px)] grid [.huijian-comments-page_&]:[--case-line:#d5ee912b]
      [.huijian-comments-page_&]:[background:linear-gradient(106deg,#272f2b,#22282a_60%,#202629)]
    `} aria-labelledby="comments-title">
      <div className={`huijian-comments-heading flex-wrap justify-between items-center gap-3 flex`}>
        <h2 id="comments-title">全部评论</h2>
        <CommentForm hero={hero} onCommentPosted={addLocalComment} />
      </div>
      {records.length > 0 ? (
        <ol className={`
          huijian-comment-list gap-3 grid [&_li]:[--comment-inline-padding:clamp(16px,_2.5vw,_24px)] [&_li]:py-3.5
          [&_li]:px-[var(--comment-inline-padding)] [&_li]:[border:1px_solid_var(--case-line)]
          [&_li]:[background:linear-gradient(100deg,#12131770,#12131740)] [&_li]:rounded-[12px]
          max-md:[&_li]:grid-cols-[minmax(0,1fr)] [&_li]:grid-cols-[minmax(0,1fr)_auto] [&_li]:items-start
          [&_li]:gap-y-2.5 [&_li]:gap-x-6 [&_li]:grid [&_p::before]:[content:""] [&_p::before]:bg-[#b98280]
          [&_p::before]:rounded-full [&_p::before]:w-0.5 [&_p::before]:h-5 [&_p::before]:absolute
          [&_p::before]:[inset-block-start:calc(.5lh_-_10px)]
          [&_p::before]:[inset-inline-start:calc(-1_*_var(--comment-inline-padding))] [&_time]:text-[var(--case-muted)]
          [&_time]:tabular-nums max-[767.001px]:[&_time]:[border-top:1px_solid_#d7b9c31a] max-[767.001px]:[&_time]:pt-2
          md:[&_time]:pt-[3px] [&_time]:text-[.8125rem] [&_time]:leading-[1.6] md:[&_time]:[text-align:end]
          md:[&_time]:whitespace-nowrap max-md:[&_p]:[max-inline-size:68ch] [&_p]:[max-inline-size:95%]
          [&_p]:text-[var(--case-text)] [&_p]:whitespace-pre-wrap [&_p]:[overflow-wrap:anywhere] [&_p]:leading-[1.8]
          [&_p]:relative [.huijian-comments-page_&_li]:[background:linear-gradient(100deg,#171c2070,#171c2040)]
          [.huijian-comments-page_&_p::before]:bg-[#9fb676] [.huijian-comments-page_&_time]:[border-color:#d5ee911a]
        `}>
          {records.map(({ id, body, dateTime }) => (
            <li key={id}>
              {id < 0 && <span className={`
                huijian-comment-pending text-[#e4f6b7] tracking-[.045em] whitespace-nowrap
                [background:linear-gradient(120deg,#3b4a32,#303b2d)] [border:1px_solid_#d5ee9170] rounded-[7px] col-span-full
                justify-self-start py-1 px-[11px] text-[.8125rem] font-semibold leading-[1.45]
                [box-shadow:inset_0_1px_#d5ee911a]
              `}>评论待审核</span>}
              <p>{body}</p>
              <time dateTime={dateTime}>{formatCommentDate(dateTime)}</time>
            </li>
          ))}
        </ol>
      ) : (
        <div className={`
          huijian-comments-empty [min-block-size:calc(clamp(234px,74vh_-_290px,352px)_-_48px)] text-[var(--case-muted)]
          text-center content-center justify-items-center gap-2.5 py-5 px-4 text-[.875rem] font-[550] grid
        `} role="status">
          <span className={`
            huijian-comments-empty-icon [aspect-ratio:1] w-12 text-[var(--case-accent)] bg-[#382b32]
            [border:1px_solid_#ffbe9f30] rounded-[14px] relative [&::before]:[content:""] [&::before]:[border:1.5px_solid]
            [&::before]:rounded-[6px] [&::before]:absolute [&::before]:[inset:13px_11px_15px] [&::after]:[content:""]
            [&::after]:bg-[#382b32] [&::after]:[border-bottom:1.5px_solid] [&::after]:[border-left:1.5px_solid]
            [&::after]:w-1.5 [&::after]:h-[5px] [&::after]:absolute [&::after]:bottom-[13px] [&::after]:left-[17px]
            [&::after]:[transform:skewY(-40deg)] [.huijian-comments-page_&]:bg-[#303b2d]
            [.huijian-comments-page_&]:[border-color:#d5ee9133] [.huijian-comments-page_&::after]:bg-[#303b2d]
          `} aria-hidden="true" />
          <p>还没有评论，欢迎留下你的感想。</p>
        </div>
      )}
      {hasMore && (
        <div className={`
          huijian-comments-load-more [min-block-size:44px] text-[var(--case-muted)] [overflow-anchor:none] content-center
          [place-items:center] gap-2 grid [&_button]:cursor-pointer
        `} ref={sentinel}>
          {status === "loading" ? (
            <div role="status">
              <span className="sr-only">正在加载更多评论</span>
              <span className={`
                huijian-more-loading-icon [aspect-ratio:1] [border:2px_solid_color-mix(in_srgb,_currentColor_34%,_transparent)]
                [border-top-color:currentColor] rounded-full w-4 [.huijian-comments-load-more_&]:[border-color:#ffbe9f40]
                [.huijian-comments-load-more_&]:[border-top-color:var(--case-accent)] [.huijian-comments-load-more_&]:w-6
                [.huijian-comments-load-more_&]:block motion-safe:[animation:.8s_linear_infinite_huijian-loading-orbit-spin]
                [.huijian-comments-page_.huijian-comments-load-more_&]:[border-color:#d5ee9140]
                [.huijian-comments-page_.huijian-comments-load-more_&]:[border-top-color:var(--case-accent)]
              `} aria-hidden="true" />
            </div>
          ) : (
            <>
              {status === "error" && <p role="alert">评论暂时无法加载。</p>}
              <button className={`
                huijian-comment-button min-h-11 text-[var(--case-accent)] whitespace-nowrap bg-[#ffbe9f13]
                [border:1px_solid_#a2756a] rounded-full justify-center items-center gap-[7px] py-1 px-3 text-[.875rem]
                font-[650] inline-flex [&:hover:not(:disabled)]:bg-[#ffbe9f26] [.huijian-comments-heading_>_&]:cursor-pointer
                [.huijian-comment-actions_&]:rounded-[8px] [.huijian-comment-actions_&]:px-[15px]
                [.huijian-comment-form_&:disabled]:opacity-60 [.huijian-comment-form_&:disabled]:cursor-default
                [.huijian-comments-page_.huijian-comments-heading_>_&]:[border-color:var(--case-accent)]
                [.huijian-comments-page_.huijian-comments-heading_>_&]:[background:var(--case-accent)]
                [.huijian-comments-page_.huijian-comments-heading_>_&]:text-[#26352b]
                [.huijian-comments-page_.huijian-comments-heading_>_&]:gap-[9px]
                [.huijian-comments-page_.huijian-comments-heading_>_&]:px-4
                [.huijian-comments-page_.huijian-comments-heading_>_&]:[box-shadow:0_3px_12px_#10181240]
                [.huijian-comments-page_.huijian-comments-heading_>_&::before]:[content:""]
                [.huijian-comments-page_.huijian-comments-heading_>_&::before]:[background:linear-gradient(currentColor,currentColor)_50%/2px_12px_no-repeat,linear-gradient(currentColor,currentColor)_50%/12px_2px_no-repeat]
                [.huijian-comments-page_.huijian-comments-heading_>_&::before]:w-3.5
                [.huijian-comments-page_.huijian-comments-heading_>_&::before]:h-3.5
                [.huijian-comments-page_.huijian-comments-heading_>_&::before]:block
                [.huijian-comments-page_.huijian-comments-heading_>_&:hover:not(:disabled)]:bg-[#e4f6b7]
                [.huijian-comments-page_.huijian-comments-load-more_&]:bg-[#d5ee9113]
                [.huijian-comments-page_.huijian-comments-load-more_&]:[border-color:#778d52]
                [.huijian-comments-page_.huijian-comments-load-more_&:hover:not(:disabled)]:bg-[#d5ee9126]
              `} type="button" onClick={() => void loadMore()}>
                {status === "error" ? "重试" : "加载更多"}
              </button>
            </>
          )}
        </div>
      )}
    </section>
  );
}
