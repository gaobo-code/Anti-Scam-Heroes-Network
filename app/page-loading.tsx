import "./page-loading.css";

export default function PageLoading({ className, label }: { className: string; label: string }) {
  return (
    <main className={`${className} page-loading [main&]:[place-items:center] [main&]:min-h-dvh [main&]:grid`}>
      <div className={`
        page-loading-icon gap-2 flex [&_span]:[aspect-ratio:1] [&_span]:[background:var(--case-accent)]
        [&_span]:opacity-50 [&_span]:rounded-full [&_span]:w-[7px]
        motion-safe:[&_span]:[animation:1.25s_ease-in-out_infinite_page-loading-pulse]
        motion-safe:[&_span:nth-child(2)]:[animation-delay:.15s]
        motion-safe:[&_span:nth-child(3)]:[animation-delay:.3s]
      `} role="status" aria-label={label}>
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </div>
    </main>
  );
}
