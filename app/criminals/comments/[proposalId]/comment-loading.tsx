import "@/app/loading-orbit.css";
import "./comment-loading.css";

export default function CommentLoading({ waiting = false }: { waiting?: boolean }) {
  return (
    <div
      className={waiting ? "loading-orbit-frame" : "proposal-comments-loading loading-orbit-frame"}
      role={waiting ? undefined : "status"}
    >
      {!waiting && <>
        <span className="sr-only">正在加载评论</span>
        <span className="loading-orbit-icon" aria-hidden="true" />
      </>}
    </div>
  );
}
