import "../../criminals.css";

export default function Loading() {
  return (
    <main className="criminals-page criminals-loading">
      <div className="criminals-loading-icon" role="status" aria-label="正在加载判决主张和评论">
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </div>
    </main>
  );
}
