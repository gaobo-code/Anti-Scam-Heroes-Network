import { CommentsLayout } from "./comments-layout";
import CommentLoading from "./comment-loading";

export default function Loading() {
  return (
    <CommentsLayout>
      <header className="huijian-summary">
        <div className="huijian-summary-copy"><h1>徽剑评论</h1></div>
      </header>
      <CommentLoading waiting />
    </CommentsLayout>
  );
}
