import type { ReactNode } from "react";
import SiteFooter from "../../../site-footer";
import SiteHeader from "../../../site-header";
import CommentLoading from "./comment-loading";
import "../../criminals.css";
import "./comments.css";

export function CommentsLayout({ backHref, children }: { backHref: string; children: ReactNode }) {
  const back = { href: backHref, label: "返回判刑主张" };
  return (
    <div className={`
      criminals-page proposal-comments-page [.criminals-page&]:grid-rows-[1fr_auto] [.criminals-page&]:min-h-dvh
      [.criminals-page&]:grid [--case-bg:#121317] [--case-panel:#1b1c22] [--case-line:#36343d] [--case-text:#fbf3ec]
      [--case-muted:#c4bbc0] [--case-accent:#ffbe9f] [--case-gutter:clamp(16px,_5vw,_72px)]
      [background:radial-gradient(ellipse_at_85%_4%,_#292127,_transparent_650px),_var(--case-bg)] min-h-svh
      text-[var(--case-text)] text-[1rem] leading-[1.75]
      [&_:is(a,_button):focus-visible]:[outline:2px_solid_var(--case-accent)]
      [&_:is(a,_button):focus-visible]:[outline-offset:4px]
    `}>
      <div className="proposal-comments-page-body">
        <SiteHeader action={back} />
        <main className={`
          criminals-container proposal-comments [.criminals-container&]:gap-y-3
          max-[600.001px]:[.criminals-container&]:w-[calc(100%_-_32px)]
          max-md:[.criminals-container&]:w-[calc(100%_-_64px)] [.criminals-container&]:w-full
          md:[.criminals-container&]:max-w-360 md:[.criminals-container&]:px-[5%] [&_h2]:font-bold
          [--case-module-gap:clamp(20px,_2.25vw,_32px)] [--case-section-gap:clamp(12px,_1.6vw,_20px)]
          gap-[var(--case-module-gap)] max-md:w-[min(1160px,_calc(100%_-_2_*_var(--case-gutter)))]
          w-[calc(min(100%,1440px)_-_10%)] py-[var(--case-module-gap)] mx-auto grid
        `}>
          {children}
        </main>
      </div>
      <SiteFooter action={back} />
    </div>
  );
}

export function CommentsLoadingPage() {
  return (
    <CommentsLayout backHref="/criminals">
      <header className={`
        proposal-summary [--proposal-inset:clamp(18px,_3.1vw,_36px)] [--proposal-divider:#bda0a333]
        [background:linear-gradient(106deg,#31242e,#24202a_60%,#1e1e27)] [border:1px_solid_#563f4a] rounded-[18px]
        min-w-0 grid relative overflow-hidden [box-shadow:0_12px_30px_#09090c40] [&::before]:[content:""]
        [&::before]:[background:linear-gradient(#ffc3a0,#b67783)] [&::before]:w-[3px] [&::before]:absolute
        [&::before]:[inset:0_auto_0_0] [&_h1]:text-[var(--case-accent)] [&_h1]:tracking-[.12em] [&_h1]:items-center
        [&_h1]:gap-2.5 max-[767.001px]:[&_h1]:text-[.8125rem] [&_h1]:text-[.875rem] [&_h1]:font-[650]
        [&_h1]:leading-[1.4] [&_h1]:flex [&_h1::after]:[content:""] [&_h1::after]:bg-[#c58c85] [&_h1::after]:w-7
        [&_h1::after]:h-[1px] md:[&:has(>_.proposal-summary-support)]:grid-cols-[minmax(0,1fr)_minmax(260px,29%)]
      `}>
        <div className={`
          proposal-summary-copy min-w-0 py-[clamp(20px,_3vw,_32px)] px-[var(--proposal-inset)]
          max-[767.001px]:py-[clamp(17px,2.6vw,20px)]
        `}>
          <h1>判决主张</h1>
        </div>
      </header>
      <CommentLoading waiting />
    </CommentsLayout>
  );
}
