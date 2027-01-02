import type { Viewport } from "next";
import { huijianCommentTopic } from "@/lib/sentencing-proposals";
import { pageMetadata } from "../../../seo";
import { CommentsLayout } from "./comments-layout";
import CommentThread from "./comment-thread";
import CommentHeading from "./comment-heading";

export const metadata = pageMetadata("/heroes/huijian/comments");
export const viewport: Viewport = { interactiveWidget: "resizes-content" };

export default function HuijianCommentsPage() {
  return (
    <CommentsLayout>
      <CommentHeading />
      <div className={`huijian-comments-thread gap-y-3 min-w-0 grid`} id="comments">
        <p className={`
          huijian-comments-approval-note text-[var(--case-muted)] items-baseline gap-1.5 text-[.8125rem] leading-[1.4]
          flex [&_span]:text-[var(--case-accent)] [&_span]:flex-none
        `}>
          <span aria-hidden="true">ⓘ</span>
          评论经过审批后才显示
        </p>
        <CommentThread hero={huijianCommentTopic.hero} />
      </div>
    </CommentsLayout>
  );
}
