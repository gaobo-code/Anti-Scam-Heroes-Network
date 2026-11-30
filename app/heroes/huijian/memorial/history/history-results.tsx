import HistoryRecords from "./history-records";
import type { ApprovedHistoryPage } from "./queries";

export function HistoryLoading({ waiting = false }: { waiting?: boolean }) {
  return (
    <div
      className={waiting ? "history-records history-loading history-loading-waiting" : "history-records history-loading"}
      id="history-records"
      role={waiting ? undefined : "status"}
    >
      {!waiting && <>
        <span className="sr-only">正在加载祭奠记录</span>
        <span className="history-loading-orbit" aria-hidden="true" />
      </>}
    </div>
  );
}

export function HistoryResults({ history }: { history: ApprovedHistoryPage }) {
  if (history.records.length === 0) {
    return (
      <div className="history-records history-table-frame" id="history-records">
        <div className="history-empty" role="status">
          <span className="history-empty-flower" aria-hidden="true">✿</span>
          <p>暂无祭奠记录</p>
        </div>
      </div>
    );
  }

  const pageKey = [history.page, history.total, ...history.records.map(({ id }) => id)].join(":");
  return <HistoryRecords key={pageKey} {...history} />;
}
