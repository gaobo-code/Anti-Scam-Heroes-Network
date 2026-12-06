import "@/app/loading-orbit.css";
import HistoryRecords from "./history-records";
import type { ApprovedHistoryPage } from "./queries";

export function HistoryLoading({ waiting = false }: { waiting?: boolean }) {
  return (
    <div
      className={`history-records history-loading loading-orbit-frame${waiting ? " history-loading-waiting" : ""}`}
      id="history-records"
      role={waiting ? undefined : "status"}
    >
      {!waiting && <>
        <span className="sr-only">正在加载祭奠记录</span>
        <span className="loading-orbit-icon" aria-hidden="true" />
      </>}
    </div>
  );
}

export function HistoryResults({ history }: { history: ApprovedHistoryPage }) {
  const pageKey = [history.page, history.total, ...history.records.map(({ id }) => id)].join(":");

  return (
    <>
      <p className="history-approval-note">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5m0-8h.01" />
        </svg>
        悼词经过审批后才显示
      </p>
      {history.records.length > 0 ? (
        <HistoryRecords key={pageKey} {...history} />
      ) : (
        <div className="history-records history-table-frame" id="history-records">
          <div className="history-empty" role="status">
            <span className="history-empty-flower" aria-hidden="true">✿</span>
            <p>暂无祭奠记录</p>
          </div>
        </div>
      )}
    </>
  );
}
