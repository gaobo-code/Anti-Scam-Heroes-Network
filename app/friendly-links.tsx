"use client";

import Image from "next/image";
import { useRef } from "react";

const siteHostname = "llwsydgs.com";
const siteIntroduction = [
  "《老赖王思宇的故事》是一个精美而有趣的网站，网站讲诉了一个盘踞在沈阳的骗子恶棍王思宇的故事，此人是老赖，他在沈阳有好几个软件公司，都是他用别人的名义开的。",
  "此人大肆欠薪，欺诈客户，殴打讨薪员工，十分嚣张，当年还想把单位的漂亮女程序员姜雪骗到西双版纳旅游，此人现在专注于在互联网上、QQ群中骗人，全国各地受害者很多。",
];

export default function FriendlyLinks() {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-controls="friendly-links-dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <span className={`
          site-header-friends-icon flex-none w-4 h-4 max-[600.001px]:hidden block relative [transform:rotate(-35deg)]
          [&::before]:[content:""] [&::before]:[border:1.5px_solid] [&::before]:rounded-[4px] [&::before]:w-[9px]
          [&::before]:h-[7px] [&::before]:my-auto [&::before]:absolute [&::before]:inset-y-0
          [&::before]:[inset-inline-start:0] [&::after]:[content:""] [&::after]:[border:1.5px_solid]
          [&::after]:rounded-[4px] [&::after]:w-[9px] [&::after]:h-[7px] [&::after]:my-auto [&::after]:absolute
          [&::after]:inset-y-0 [&::after]:[inset-inline-end:0]
        `} aria-hidden="true" />
        <span className={`site-header-friends-label max-[600.001px]:[text-underline-offset:.3em] max-[600.001px]:[text-decoration:underline_2px]`}>友情链接</span>
      </button>
      <dialog
        ref={dialog}
        className={`
          landing-friends-dialog overscroll-contain [scrollbar-width:thin] [scrollbar-color:#829687_transparent]
          [background:var(--friendly-links-surface)] text-[#273b30] [border:1px_solid_#42584b]
          max-[460.001px]:rounded-[22px] rounded-[24px] max-[460.001px]:w-[min(420px,100%_-_20px)]
          max-md:w-[min(500px,100%_-_24px)] w-[min(512px,100%_-_24px)] max-[460.001px]:max-h-[calc(100dvh_-_20px)]
          max-h-[calc(100dvh_-_24px)] m-auto p-0 fixed inset-0 overflow-auto
          [box-shadow:0_28px_84px_#08140cc2,0_3px_12px_#08140c4d] md:[--friends-side-padding:28px]
          [&::backdrop]:[backdrop-filter:blur(5px)] [&::backdrop]:bg-[#0d1914ad]
          motion-safe:[&[open]]:[animation:.2s_cubic-bezier(.2,.7,.3,1)_both_landing-friends-enter]
        `}
        id="friendly-links-dialog"
        aria-labelledby="friend-site-title"
        aria-describedby="friend-site-introduction"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close();
          }
        }}
      >
        <div className={`
          landing-friends-panel bg-[#274238] max-[460.001px]:grid-rows-[auto_minmax(0,1fr)_auto]
          max-[460.001px]:max-h-[calc(100dvh_-_22px)] max-[460.001px]:grid
        `}>
          <div className={`
            landing-friends-heading text-[#f4f6ed]
            max-[460.001px]:[background:radial-gradient(145px_106px_at_50%_33%,#94ae9073,#0000),linear-gradient(140deg,#203a32,#253f34_60%,#314a3d)]
            max-md:[background:radial-gradient(at_78%_72%,#9fb79b68,#0000_55%),linear-gradient(124deg,#1d332f,#213b33_58%,#3b584b)]
            [background:radial-gradient(156px_112px_at_calc(100%_-_112px)_67%,#acc3a675,#88a38b36_56%,#0000),linear-gradient(122deg,#203732,#263f36_61%,#426152)]
            max-[460.001px]:grid-cols-[minmax(0,1fr)] max-md:grid-cols-[minmax(0,1fr)_clamp(104px,23vw,144px)]
            grid-cols-[minmax(0,1fr)_150px] max-[460.001px]:[place-items:end_center] max-[460.001px]:gap-1.5 gap-3.5
            max-[460.001px]:min-h-auto max-md:min-h-42 min-h-44 max-[460.001px]:pt-[11px] max-[460.001px]:pr-4
            max-[460.001px]:pb-4 max-[460.001px]:pl-4 max-md:pt-4 max-md:pr-13 max-md:pb-0 max-md:pl-5.5 pt-4.5 pr-[53px]
            pb-0 pl-[var(--friends-side-padding)] grid relative min-[460.001px]:items-end [&_h2]:text-[var(--lime)]
            [&_h2]:tracking-[-.035em] max-[460.001px]:[&_h2]:[text-indent:0] max-md:[&_h2]:[text-indent:-.38em]
            [&_h2]:[text-indent:-.48em] [&_h2]:whitespace-nowrap max-[460.001px]:[&_h2]:text-center
            max-[460.001px]:[&_h2]:[grid-row:1] [&_h2]:m-0 max-[460.001px]:[&_h2]:[padding-block-end:0]
            max-md:[&_h2]:[padding-block-end:15px] [&_h2]:[padding-block-end:0]
            max-[460.001px]:[&_h2]:text-[clamp(18px,6.2vw,23px)] [&_h2]:text-[clamp(20px,4.7vw,28px)] [&_h2]:font-extrabold
            [&_h2]:leading-[1.17] [&_form]:z-3 [&_form]:m-0 [&_form]:absolute [&_form]:[inset-block-start:5px]
            [&_form]:[inset-inline-end:5px]
          `}>
            <div className={`
              landing-friends-identity max-[460.001px]:[grid-row:2] self-center max-[460.001px]:justify-items-center
              md:justify-items-start max-[460.001px]:gap-1 md:gap-2.5 min-w-0 max-[460.001px]:grid md:grid
              md:[padding-block-end:14px]
            `}>
              <p className={`
                landing-friends-site-date text-[#cbdcc9] max-[460.001px]:[grid-row:2] max-[460.001px]:m-0 md:m-0
                max-[460.001px]:text-[13px] md:text-[13px] max-[460.001px]:leading-[1.4] md:leading-[1.4] max-[460.001px]:block
                max-md:hidden block md:tracking-[.045em] md:whitespace-nowrap max-[460.001px]:[&_time]:tabular-nums
              `}>
                网站成立于 <time dateTime="2025-11-18">2025年11月18日</time>
              </p>
              <h2 id="friend-site-title">《老赖王思宇的故事》</h2>
            </div>
            <div className={`
              landing-friend-portrait z-2 [aspect-ratio:1]
              max-[460.001px]:[background:linear-gradient(155deg,#e8edda,#bccfbd)] max-[460.001px]:[border:1px_solid_#d3e4c8]
              max-[460.001px]:rounded-full max-[460.001px]:[grid-row:1] max-[460.001px]:w-18 w-full relative overflow-hidden
              max-[460.001px]:[box-shadow:0_0_0_3px_#d2e2c329] max-[460.001px]:[mask-image:none]
              [mask-image:linear-gradient(#000_81%,#0000),linear-gradient(90deg,#000_calc(100%_-_12px),#0000)]
              [mask-composite:intersect] md:[margin-block-end:4px]
            `}>
              <Image
                className={`landing-friend-image object-contain [transform-origin:52%_4%] [transform:scale(1.84)]`}
                src="/wang-siyu-portrait.webp"
                alt="《老赖王思宇的故事》网站宣传图中的人物肖像"
                fill
                sizes="(min-width: 768px) 276px, (max-width: 460px) 129px, (max-width: 626px) 42.32vw, 265px"
              />
            </div>
            <form method="dialog">
              <button className={`
                landing-friends-close w-11 h-11 text-[inherit] cursor-pointer [background:0_0] [border:0] rounded-full
                [place-items:center] p-0 text-[22px] leading-[1] grid [&_span]:bg-[#1a2c2866]
                [&_span]:[border:1px_solid_#f3f6df38] [&_span]:rounded-full [&_span]:[place-items:center] [&_span]:w-8
                [&_span]:h-8 [&_span]:[transition:background-color_.2s] [&_span]:grid [&:hover_span]:bg-[#192b26c9]
                [.landing-friends-dialog_&:focus-visible]:[outline-offset:0]
              `} type="submit" aria-label="关闭友情链接">
                <span aria-hidden="true">×</span>
              </button>
            </form>
          </div>
          <div className={`
            landing-friends-content z-1 max-[460.001px]:overscroll-contain max-[460.001px]:[scrollbar-width:thin]
            max-[460.001px]:[scrollbar-color:#829687_transparent]
            max-md:[background:linear-gradient(145deg,#fdfbf4,#f5f7ed)]
            [background:linear-gradient(155deg,#fdfcf6,#f6f7ee)] max-[460.001px]:[border-radius:17px_17px_0_0]
            max-md:[border-radius:19px_19px_0_0] [border-radius:21px_21px_0_0] max-md:gap-[9px] gap-3
            max-[460.001px]:min-h-0 max-[460.001px]:mt-[-8px] mt-[-10px] max-[460.001px]:pt-[15px] max-[460.001px]:pr-4
            max-[460.001px]:pb-3.5 max-[460.001px]:pl-4 max-md:pt-5.5 max-md:pr-6 max-md:pb-[17px] max-md:pl-6 pt-5.5
            pr-[var(--friends-side-padding)] pb-[19px] pl-[var(--friends-side-padding)] grid relative
            max-[460.001px]:overflow-auto [&_p]:text-[#354239] [&_p]:tracking-[.025em] [&_p]:whitespace-pre-wrap [&_p]:m-0
            [&_p]:text-[16px] max-[460.001px]:[&_p]:leading-[1.68] [&_p]:leading-[1.81] focus-visible:[outline-offset:-2px]
            focus-visible:[outline:2px_solid_#55765e]
          `} id="friend-site-introduction" role="region" aria-label="网站介绍" tabIndex={0}>
            {siteIntroduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <a
            className={`
              landing-friend-link text-[#496253] max-[460.001px]:z-2 max-[460.001px]:bg-[#edf3e8] bg-[#eff3e9]
              [border-top:1px_solid_#dce4d7] justify-between items-center gap-3 max-md:min-h-15.5 min-h-16.5
              max-[460.001px]:py-2 max-[460.001px]:px-4 max-md:py-2 max-md:px-6 py-2.5 px-[var(--friends-side-padding)]
              no-underline [transition:background-color_.2s] flex max-[460.001px]:relative
              max-[460.001px]:[box-shadow:0_-4px_12px_#213d290d] hover:bg-[#e7eee1]
              [.landing-friends-dialog_&:focus-visible]:[outline-offset:-4px]
              [.landing-friends-dialog_&:focus-visible]:[outline-color:#3b654f]
            `}
            href={`https://${siteHostname}`}
            target="_blank"
            rel="noopener"
            aria-label="访问网站（在新标签页打开）"
          >
            <span className={`
              landing-friend-link-domain tracking-[.01em] [overflow-wrap:anywhere] [font:600_13px/1.4_Arial,sans-serif]
              [.landing-friend-link:hover_&]:[text-underline-offset:3px]
              [.landing-friend-link:hover_&]:[text-decoration:underline]
            `}>{siteHostname}</span>
            <span className={`
              landing-friend-link-action text-[#f6f8ee] whitespace-nowrap max-md:bg-[#244337]
              [background:#213e32_linear-gradient(145deg,#315241,#0000)] max-[460.001px]:rounded-[16px] rounded-[14px]
              shrink-0 items-center gap-2.5 min-h-11 py-[7px] px-[15px] text-[15px] font-[750] leading-[1.3]
              max-md:[transition:background-color_.2s] [transition:background-color_.2s,border-color_.2s,box-shadow_.2s]
              inline-flex md:[border:1px_solid_#3d5c4b] md:px-[17px]
              md:[box-shadow:inset_0_1px_#ffffff1c,0_3px_7px_#183a292b] [.landing-friend-link:hover_&]:bg-[#325648]
              md:[.landing-friend-link:is(:hover,_:focus-visible)_&]:bg-[#4c715a]
              md:[.landing-friend-link:is(:hover,_:focus-visible)_&]:[border-color:#78946a]
              md:[.landing-friend-link:is(:hover,_:focus-visible)_&]:[box-shadow:inset_0_1px_#ffffff38,0_4px_10px_#183a2940]
            `}>
              访问网站 <span className={`
                landing-friend-link-arrow text-[var(--lime)] text-[16px] leading-[1] motion-safe:[transition:transform_.2s]
                motion-safe:[.landing-friend-link:hover_&]:[transform:translate(1px,-1px)]
              `} aria-hidden="true">↗</span>
            </span>
          </a>
        </div>
      </dialog>
    </>
  );
}
