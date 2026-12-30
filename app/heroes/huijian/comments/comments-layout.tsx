import type { ReactNode } from "react";
import SiteFooter from "../../../site-footer";
import SiteHeader from "../../../site-header";
import "./huijian-comments.css";

export function CommentsLayout({ children }: { children: ReactNode }) {
  const back = { href: "/heroes/huijian#comments", label: "返回徽剑详情" };
  return (
    <div className={`
      huijian-discussion-page huijian-comments-page [--case-bg:#121317] [--case-panel:#1b1c22] [--case-line:#36343d]
      [--case-text:#fbf3ec] [--case-muted:#c4bbc0] [--case-accent:#ffbe9f] [--case-gutter:clamp(16px,_5vw,_72px)]
      [background:radial-gradient(ellipse_at_85%_4%,_#292127,_transparent_650px),_var(--case-bg)] min-h-svh
      text-[var(--case-text)] text-[1rem] leading-[1.75]
      [&_:is(a,_button):focus-visible]:[outline:2px_solid_var(--case-accent)]
      [&_:is(a,_button):focus-visible]:[outline-offset:4px] [.huijian-discussion-page&]:grid-rows-[1fr_auto]
      [.huijian-discussion-page&]:min-h-dvh [.huijian-discussion-page&]:grid
      [&:is(.huijian-comments-page,_.huijian-route-loading)]:[--case-bg:#171c20]
      [&:is(.huijian-comments-page,_.huijian-route-loading)]:[--case-panel:#22282a]
      [&:is(.huijian-comments-page,_.huijian-route-loading)]:[--case-line:#d5ee9133]
      [&:is(.huijian-comments-page,_.huijian-route-loading)]:[--case-text:#f1f2e9]
      [&:is(.huijian-comments-page,_.huijian-route-loading)]:[--case-muted:#b3bbb6]
      [&:is(.huijian-comments-page,_.huijian-route-loading)]:[--case-accent:#d5ee91]
      [&:is(.huijian-comments-page,_.huijian-route-loading)]:[background:radial-gradient(ellipse_at_85%_4%,_#29362c,_transparent_650px),_var(--case-bg)]
    `}>
      <div className="huijian-comments-page-body">
        <SiteHeader action={back} />
        <main className={`
          huijian-comments-container huijian-comments [--case-module-gap:clamp(20px,_2.25vw,_32px)]
          [--case-section-gap:clamp(12px,_1.6vw,_20px)] gap-[var(--case-module-gap)]
          max-md:w-[min(1160px,_calc(100%_-_2_*_var(--case-gutter)))] w-[calc(min(100%,1440px)_-_10%)]
          py-[var(--case-module-gap)] mx-auto grid [.huijian-comments-container&]:gap-y-3
          max-[600.001px]:[.huijian-comments-container&]:w-[calc(100%_-_32px)]
          max-md:[.huijian-comments-container&]:w-[calc(100%_-_64px)] [.huijian-comments-container&]:w-full
          md:[.huijian-comments-container&]:max-w-360 md:[.huijian-comments-container&]:px-[5%]
        `}>
          {children}
        </main>
      </div>
      <SiteFooter action={back} />
    </div>
  );
}
