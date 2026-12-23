import type { Viewport } from "next";
import { connection } from "next/server";
import { huijianCommentTopic } from "@/lib/sentencing-proposals";
import { pageMetadata } from "../../../seo";
import { CommentsLayout } from "./comments-layout";
import CommentThread from "./comment-thread";
import CommentHeading from "./comment-heading";

export const metadata = pageMetadata("/heroes/huijian/comments");
export const viewport: Viewport = { interactiveWidget: "resizes-content" };

export default async function HuijianCommentsPage() {
  await connection();

  return (
    <CommentsLayout>
      <CommentHeading />
      <div className="huijian-comments-thread" id="comments">
        <p className="huijian-comments-approval-note">
          <span aria-hidden="true">ⓘ</span>
          评论经过审批后才显示
        </p>
        <CommentThread hero={huijianCommentTopic.hero} />
      </div>
    </CommentsLayout>
  );
}
