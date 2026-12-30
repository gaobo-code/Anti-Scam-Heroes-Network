import "@/app/loading-orbit.css";

export default function CommentLoading({ waiting = false }: { waiting?: boolean }) {
  return (
    <div
      className={waiting ? "loading-orbit-frame" : "proposal-comments-loading loading-orbit-frame"}
      role={waiting ? undefined : "status"}
    >
      {!waiting && <>
        <span className="sr-only">正在加载评论</span>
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
