import "./criminals.css";

export default function Loading() {
  return (
    <main className="criminals-page criminals-loading">
      <div className="criminals-loading-icon" role="status" aria-label="正在加载罪犯名单" />
    </main>
  );
}
