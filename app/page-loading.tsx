import "./page-loading.css";

export default function PageLoading({ className, label }: { className: string; label: string }) {
  return (
    <main className={`${className} page-loading`}>
      <div className="page-loading-icon" role="status" aria-label={label}>
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </div>
    </main>
  );
}
