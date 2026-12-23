export default function CommentLoading({ waiting = false }: { waiting?: boolean }) {
  return (
    <div
      className={waiting ? "huijian-loading-orbit-frame" : "huijian-comments-loading huijian-loading-orbit-frame"}
      role={waiting ? undefined : "status"}
    >
      {!waiting && <>
        <span className="sr-only">正在加载评论</span>
        <span className="huijian-loading-orbit-icon" aria-hidden="true" />
      </>}
    </div>
  );
}
