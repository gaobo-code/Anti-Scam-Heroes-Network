import "@/app/loading-orbit.css";
import HistoryRecords from "./history-records";
import type { ApprovedHistoryPage } from "./queries";

export function HistoryLoading({ waiting = false }: { waiting?: boolean }) {
  return (
    <div
      className={`history-records history-loading loading-orbit-frame [--history-loading-offset:26px] text-[var(--accent)] mt-2 scroll-mt-4.5 relative overflow-hidden [&:not(.history-loading-waiting)::before]:top-[calc(50%_+_var(--history-loading-offset))] [&:not(.history-loading-waiting)::before]:[aspect-ratio:388/224] [&:not(.history-loading-waiting)::before]:pointer-events-none [&:not(.history-loading-waiting)::before]:[content:""] [&:not(.history-loading-waiting)::before]:[background:radial-gradient(closest-side,#b6d88e1a,#b6d88e0d_45%,#0000)] [&:not(.history-loading-waiting)::before]:w-[min(388px,92%)] [&:not(.history-loading-waiting)::before]:absolute [&:not(.history-loading-waiting)::before]:left-[50%] [&:not(.history-loading-waiting)::before]:[transform:translate(-50%,-50%)] ${waiting ? " history-loading-waiting" : ""}`}
      id="history-records"
      role={waiting ? undefined : "status"}
    >
      {!waiting && <>
        <span className="sr-only">正在加载祭奠记录</span>
        <span className={`
          loading-orbit-icon [.proposal-comments-loading_&]:[translate:0_36px]
          [.history-loading_&]:[translate:0_var(--history-loading-offset)] [aspect-ratio:1]
          [background:radial-gradient(circle,_color-mix(in_srgb,_currentColor_67%,_transparent)_0_3px,_color-mix(in_srgb,_currentColor_16%,_transparent)_4px,_transparent_13px)]
          rounded-full w-[clamp(58px,8vw,76px)] relative [scale:1.14] [&::before]:[content:""]
          [&::before]:[background:repeating-conic-gradient(from_10deg,_color-mix(in_srgb,_currentColor_31%,_transparent)_0deg_22deg,_transparent_23deg_36deg)]
          [&::before]:rounded-full [&::before]:absolute [&::before]:inset-0
          [&::before]:[mask-image:radial-gradient(farthest-side,#0000_calc(100%_-_3px),#000_calc(100%_-_2px))]
          [&::after]:[content:""]
          [&::after]:[background:conic-gradient(from_45deg,_color-mix(in_srgb,_currentColor_10%,_transparent)_0_49%,_color-mix(in_srgb,_currentColor_26%,_transparent)_62%,_color-mix(in_srgb,_currentColor_47%,_transparent)_82%,_currentColor_97%,_color-mix(in_srgb,_currentColor_10%,_transparent)_100%)]
          [&::after]:rounded-full [&::after]:absolute [&::after]:inset-2
          [&::after]:[mask-image:radial-gradient(farthest-side,#0000_calc(100%_-_3px),#000_calc(100%_-_2px))]
          motion-safe:[&::after]:[animation:1.6s_linear_infinite_loading-orbit-spin]
        `} aria-hidden="true" />
      </>}
    </div>
  );
}

export function HistoryResults({ history }: { history: ApprovedHistoryPage }) {
  const pageKey = [history.page, history.total, ...history.records.map(({ id }) => id)].join(":");

  return (
    <>
      <p className={`
        history-approval-note w-fit text-[var(--muted)] items-center gap-1.5 mt-2 mr-0 mb-0 ml-0 text-[13px]
        leading-[1.4] flex [&_svg]:text-[var(--accent)] [&_svg]:opacity-80 [&_svg]:flex-none
      `}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5m0-8h.01" />
        </svg>
        悼词经过审批后才显示
      </p>
      {history.records.length > 0 ? (
        <HistoryRecords key={pageKey} {...history} />
      ) : (
        <div className={`
          history-records history-table-frame [border:1px_solid_var(--line)] bg-[#20262a] rounded-[13px] mt-2
          scroll-mt-4.5 overflow-hidden
        `} id="history-records">
          <div className={`
            history-empty isolate text-center
            [background:radial-gradient(at_50%_31%,#d5ee910d,#0000_45%),radial-gradient(at_50%_35%,#2e3b31,#202925_59%,#1d2427)]
            [place-content:center] justify-items-center gap-[17px] min-h-[clamp(234px,74vh_-_290px,352px)] py-9 px-6 grid
            relative [&::before]:-z-1 [&::before]:[content:""]
            [&::before]:[background:radial-gradient(circle,#d5ee912b_1px,#0000_1px)_50%/14px_14px] [&::before]:absolute
            [&::before]:inset-0 [&::before]:[mask-image:linear-gradient(90deg,#0009,#0000_37%_63%,#0009)] [&::after]:-z-1
            [&::after]:pointer-events-none [&::after]:[content:""] [&::after]:[border:1px_solid_#d5ee9130]
            [&::after]:rounded-[8px] [&::after]:absolute [&::after]:inset-[13px]
            [&::after]:[mask-image:linear-gradient(90deg,#000,#0000_31%_69%,#000)] [&_p]:text-[var(--ink)]
            [&_p]:tracking-[.06em] [&_p]:m-0 [&_p]:[font-family:Songti_SC,STSong,SimSun,serif]
            [&_p]:text-[clamp(22px,2.4vw,30px)] [&_p]:font-bold [&_p]:leading-[1.3] [&_p::after]:[content:""]
            [&_p::after]:[background:radial-gradient(circle,#d5ee918c_0_2px,#0000_2.5px),radial-gradient(circle_at_15%,#d5ee9140_0_1px,#0000_1.5px),radial-gradient(circle_at_85%,#d5ee9140_0_1px,#0000_1.5px)]
            [&_p::after]:w-10.5 [&_p::after]:h-[5px] [&_p::after]:mt-4.5 [&_p::after]:mr-auto [&_p::after]:mb-0
            [&_p::after]:ml-auto [&_p::after]:block
          `} role="status">
            <span className={`
              history-empty-flower text-[#d5e6b0] [background:linear-gradient(150deg,#d5ee911c,#d5ee9105)]
              [border:1px_solid_#d5ee9140] rounded-[14px] [place-items:center] w-11.5 h-11.5 text-[23px] leading-[1] grid
              relative [box-shadow:0_0_0_5px_#d5ee910a,0_0_25px_#d5ee911b] [&::before]:[content:""]
              [&::before]:[background:linear-gradient(90deg,#0000,#d5ee915c)] [&::before]:w-[clamp(26px,7vw,64px)]
              [&::before]:h-[1px] [&::before]:absolute [&::before]:top-[50%] [&::before]:right-[calc(100%_+_12px)]
              [&::after]:[content:""] [&::after]:[background:linear-gradient(90deg,#d5ee915c,#0000)]
              [&::after]:w-[clamp(26px,7vw,64px)] [&::after]:h-[1px] [&::after]:absolute [&::after]:top-[50%]
              [&::after]:left-[calc(100%_+_12px)]
            `} aria-hidden="true">✿</span>
            <p>暂无祭奠记录</p>
          </div>
        </div>
      )}
    </>
  );
}
